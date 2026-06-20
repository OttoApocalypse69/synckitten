import os
import sys
import time
import shutil

# Reconfigure stdout/stderr to support emojis in Windows console
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8')

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import Dict, List, Any, Optional

from backend import database
from backend import pipeline

app = FastAPI(title="SyncKitten API 🐾")

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add cache-control middleware to prevent browser caching of API responses
@app.middleware("http")
async def add_no_cache_headers(request, call_next):
    response = await call_next(request)
    if request.url.path.startswith("/api"):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
    return response

# Pydantic models for request bodies
class SongCreate(BaseModel):
    artist: str
    title: str
    lyrics: str

class SettingsUpdate(BaseModel):
    mode: Optional[str] = None
    whisper_model: Optional[str] = None

class SongReview(BaseModel):
    lrc: str
    words: List[Dict[str, Any]]
    approved: bool

@app.on_event("startup")
def startup_event():
    # Reset any stuck 'syncing' songs back to 'queued' on startup
    songs = database.get_songs()
    for s in songs:
        if s["status"] == "syncing":
            database.update_song(s["id"], {"status": "queued"})
            
    # If settings in database say the pipeline should be running, auto-start it
    settings = database.get_settings()
    if settings.get("pipeline_running", False):
        pipeline.start_pipeline()

@app.on_event("shutdown")
def shutdown_event():
    # Stop pipeline when shutting down
    pipeline.stop_pipeline()

@app.get("/api/status")
def get_status():
    settings = database.get_settings()
    songs = database.get_songs()
    
    # Count statuses
    queued_count = sum(1 for s in songs if s["status"] == "queued")
    syncing_song = next((s for s in songs if s["status"] == "syncing"), None)
    pending_count = sum(1 for s in songs if s["status"] == "pending_review")
    approved_count = sum(1 for s in songs if s["status"] == "approved")
    error_count = sum(1 for s in songs if s["status"] == "error")
    
    return {
        "pipeline_running": settings.get("pipeline_running", False),
        "mode": settings.get("mode", "simulation"),
        "whisper_model": settings.get("whisper_model", "tiny"),
        "counts": {
            "queued": queued_count,
            "syncing": syncing_song is not None,
            "pending_review": pending_count,
            "approved": approved_count,
            "error": error_count
        },
        "current_song": syncing_song
    }

@app.post("/api/pipeline/start")
def start_pipeline():
    started = pipeline.start_pipeline()
    if not started:
        return {"status": "already_running", "message": "Pipeline is already running! 🌸"}
    return {"status": "started", "message": "Pipeline started successfully! 🚀"}

@app.post("/api/pipeline/stop")
def stop_pipeline():
    stopped = pipeline.stop_pipeline()
    if not stopped:
        return {"status": "already_stopped", "message": "Pipeline is already stopped! 💤"}
    return {"status": "stopped", "message": "Pipeline stopped successfully! 🛑"}

@app.get("/api/settings")
def get_settings():
    return database.get_settings()

@app.post("/api/settings")
def update_settings(req: SettingsUpdate):
    updates = {}
    if req.mode is not None:
        updates["mode"] = req.mode
    if req.whisper_model is not None:
        updates["whisper_model"] = req.whisper_model
        
    updated = database.update_settings(updates)
    
    # If mode or settings changed, log it
    pipeline.log_message(f"Settings updated: Mode={updated.get('mode')}, Model={updated.get('whisper_model')}")
    
    # If settings changed, we might restart the pipeline if it is running
    settings = database.get_settings()
    if settings.get("pipeline_running", False):
        pipeline.stop_pipeline()
        pipeline.start_pipeline()
        
    return updated

@app.get("/api/songs")
def get_songs():
    return database.get_songs()

@app.post("/api/songs/add")
def add_song(req: SongCreate):
    if not req.artist or not req.title or not req.lyrics:
        raise HTTPException(status_code=400, detail="Missing artist, title, or lyrics!")
    song = database.add_song(req.artist, req.title, req.lyrics)
    pipeline.log_message(f"Added new song to queue: {req.artist} - {req.title}")
    return song

@app.delete("/api/songs/{song_id}")
def delete_song(song_id: str):
    success = database.delete_song(song_id)
    if not success:
        raise HTTPException(status_code=404, detail="Song not found!")
    pipeline.log_message(f"Deleted song: {song_id}")
    return {"status": "success", "message": "Song deleted successfully!"}

@app.get("/api/songs/{song_id}/audio")
def get_song_audio(song_id: str):
    song = database.get_song(song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found!")
    
    audio_path = song.get("audio_path")
    if not audio_path or not os.path.exists(audio_path):
        raise HTTPException(status_code=404, detail="Audio file not found on disk!")
        
    return FileResponse(audio_path, media_type="audio/mpeg")

@app.post("/api/songs/{song_id}/review")
def review_song(song_id: str, req: SongReview):
    song = database.get_song(song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found!")
        
    updates = {
        "lrc": req.lrc,
        "words": req.words
    }
    
    if req.approved:
        updates["status"] = "approved"
        pipeline.log_message(f"Song '{song['artist']} - {song['title']}' reviewed & APPROVED! 💖")
        
        # Cleanup audio file post-approval to save space (as per rules)
        audio_path = song.get("audio_path")
        if audio_path and os.path.exists(audio_path):
            try:
                os.remove(audio_path)
                updates["audio_path"] = ""
                pipeline.log_message(f"Cleaned up audio file for '{song['artist']} - {song['title']}' to free storage.")
            except Exception as e:
                pipeline.log_message(f"Warning: Failed to delete audio file: {e}")
    else:
        updates["status"] = "pending_review"
        pipeline.log_message(f"Song '{song['artist']} - {song['title']}' changes saved.")
        
    updated_song = database.update_song(song_id, updates)
    return updated_song

@app.post("/api/songs/{song_id}/reject")
def reject_song(song_id: str):
    song = database.get_song(song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found!")
        
    # Delete associated audio if exists to free space and force re-download
    audio_path = song.get("audio_path")
    if audio_path and os.path.exists(audio_path):
        try:
            os.remove(audio_path)
        except Exception as e:
            pipeline.log_message(f"Warning: Failed to delete audio file: {e}")
            
    updates = {
        "status": "queued",
        "lrc": "",
        "words": [],
        "error_message": "",
        "audio_path": ""
    }
    
    updated_song = database.update_song(song_id, updates)
    pipeline.log_message(f"Song '{song['artist']} - {song['title']}' was REJECTED and queued for re-alignment! 🔄")
    return updated_song


@app.get("/api/logs")
def get_logs(lines: int = 100):
    return {"logs": pipeline.get_pipeline_logs(lines)}

class FetchRequest(BaseModel):
    query: str

@app.post("/api/lrclib/auto-fetch")
def auto_fetch_songs(req: FetchRequest):
    if not req.query:
        raise HTTPException(status_code=400, detail="Missing search query!")
    
    from backend import lrclib_client
    try:
        discovered = lrclib_client.fetch_unsynced_songs(req.query)
        added_count = 0
        for song in discovered:
            # Check if this song (artist + title) is already in the database
            # to avoid duplicates
            existing = [s for s in database.get_songs() if s["artist"].lower() == song["artist"].lower() and s["title"].lower() == song["title"].lower()]
            if not existing:
                database.add_song(
                    artist=song["artist"],
                    title=song["title"],
                    lyrics=song["lyrics"],
                    album=song.get("album"),
                    lrclib_id=song.get("lrclib_id")
                )
                added_count += 1
                pipeline.log_message(f"[LRCLIB] Auto-queued discovered track: {song['artist']} - {song['title']}")
                
        return {
            "status": "success",
            "message": f"Found {len(discovered)} tracks on LRCLIB. Added {added_count} new songs to the queue! 🐾",
            "found": len(discovered),
            "added": added_count
        }
    except Exception as e:
        pipeline.log_message(f"[LRCLIB] Auto-fetch error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/songs/{song_id}/publish")
def publish_song(song_id: str):
    song = database.get_song(song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found!")
    if not song.get("lrc"):
        raise HTTPException(status_code=400, detail="Song does not have synchronized lyrics!")
    
    try:
        plain_lyrics = song.get("lyrics")
        synced_lyrics = song.get("lrc")
        
        # Publish
        from backend import lrclib_client
        res = lrclib_client.publish_lyrics(
            artist=song["artist"],
            title=song["title"],
            plain_lyrics=plain_lyrics,
            synced_lyrics=synced_lyrics,
            album=song.get("album"),
            duration=song.get("duration")
        )
        
        # Update status to 'published' and clean up audio file
        updates = {
            "status": "published",
            "published_at": time.strftime("%Y-%m-%d %H:%M:%S")
        }
        audio_path = song.get("audio_path")
        if audio_path and os.path.exists(audio_path):
            try:
                os.remove(audio_path)
                updates["audio_path"] = ""
            except Exception:
                pass
                
        database.update_song(song_id, updates)
        return {"status": "success", "message": "Successfully published to LRCLIB! 🌐", "token": res["publish_token"]}
    except Exception as e:
        pipeline.log_message(f"Failed to publish '{song['artist']} - {song['title']}' to LRCLIB: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
