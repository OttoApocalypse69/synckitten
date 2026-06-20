import os
import sqlite3
import json
import uuid
from typing import Dict, List, Any, Optional

DB_FILE = os.path.join(os.path.dirname(__file__), "songs.db")

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    # Create songs table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS songs (
        id TEXT PRIMARY KEY,
        artist TEXT NOT NULL,
        title TEXT NOT NULL,
        album TEXT,
        lyrics TEXT NOT NULL,
        status TEXT NOT NULL,
        lrc TEXT,
        error_message TEXT,
        audio_path TEXT,
        duration REAL DEFAULT 0,
        words_json TEXT,
        lrclib_id TEXT,
        published_at TEXT
    )
    """)
    # Create settings table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    )
    """)
    
    # Insert default settings if not exists
    cursor.execute("SELECT COUNT(*) FROM settings")
    if cursor.fetchone()[0] == 0:
        cursor.execute("INSERT INTO settings (key, value) VALUES (?, ?)", ("mode", "simulation"))
        cursor.execute("INSERT INTO settings (key, value) VALUES (?, ?)", ("whisper_model", "tiny"))
        cursor.execute("INSERT INTO settings (key, value) VALUES (?, ?)", ("pipeline_running", "0"))
        
    conn.commit()
    conn.close()

# Auto-initialize database on import
init_db()

def get_songs() -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM songs")
    rows = cursor.fetchall()
    conn.close()
    
    songs = []
    for r in rows:
        song = dict(r)
        # Deserialize words_json
        try:
            song["words"] = json.loads(r["words_json"]) if r["words_json"] else []
        except Exception:
            song["words"] = []
        # Remove raw database serialization fields from API output
        if "words_json" in song:
            del song["words_json"]
        songs.append(song)
    return songs

def get_song(song_id: str) -> Optional[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM songs WHERE id = ?", (song_id,))
    row = cursor.fetchone()
    conn.close()
    if not row:
        return None
    song = dict(row)
    try:
        song["words"] = json.loads(row["words_json"]) if row["words_json"] else []
    except Exception:
        song["words"] = []
    if "words_json" in song:
        del song["words_json"]
    return song

def add_song(artist: str, title: str, lyrics: str, album: Optional[str] = None, lrclib_id: Optional[str] = None) -> Dict[str, Any]:
    conn = get_db_connection()
    cursor = conn.cursor()
    song_id = str(uuid.uuid4())
    
    # Clean up lyrics
    lines = [line.strip() for line in lyrics.split("\n") if line.strip()]
    cleaned_lyrics = "\n".join(lines)
    
    cursor.execute("""
    INSERT INTO songs (id, artist, title, album, lyrics, status, words_json, lrclib_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (song_id, artist, title, album, cleaned_lyrics, "queued", "[]", lrclib_id))
    conn.commit()
    conn.close()
    
    return get_song(song_id)

def update_song(song_id: str, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if song exists
    cursor.execute("SELECT 1 FROM songs WHERE id = ?", (song_id,))
    if not cursor.fetchone():
        conn.close()
        return None
        
    # Translate 'words' list to 'words_json' string
    db_updates = {}
    for k, v in updates.items():
        if k == "words":
            db_updates["words_json"] = json.dumps(v, ensure_ascii=False)
        else:
            db_updates[k] = v
            
    # Dynamically build UPDATE query
    if db_updates:
        fields = ", ".join([f"{k} = ?" for k in db_updates.keys()])
        values = list(db_updates.values())
        values.append(song_id)
        cursor.execute(f"UPDATE songs SET {fields} WHERE id = ?", values)
        conn.commit()
        
    conn.close()
    return get_song(song_id)

def delete_song(song_id: str) -> bool:
    song = get_song(song_id)
    if not song:
        return False
        
    # Delete associated audio if exists
    if song.get("audio_path") and os.path.exists(song["audio_path"]):
        try:
            os.remove(song["audio_path"])
        except Exception:
            pass
            
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM songs WHERE id = ?", (song_id,))
    conn.commit()
    conn.close()
    return True

def get_settings() -> Dict[str, Any]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT key, value FROM settings")
    rows = cursor.fetchall()
    conn.close()
    
    settings = {}
    for r in rows:
        # Convert numeric settings back to boolean/int if appropriate
        key, val = r["key"], r["value"]
        if val.isdigit():
            # If key is pipeline_running, treat as bool
            if key == "pipeline_running":
                settings[key] = bool(int(val))
            else:
                settings[key] = int(val)
        else:
            settings[key] = val
    return settings

def update_settings(settings_update: Dict[str, Any]) -> Dict[str, Any]:
    conn = get_db_connection()
    cursor = conn.cursor()
    for k, v in settings_update.items():
        # Serialize boolean/int values to string
        if isinstance(v, bool):
            val_str = "1" if v else "0"
        else:
            val_str = str(v)
        cursor.execute("""
        INSERT INTO settings (key, value)
        VALUES (?, ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
        """, (k, val_str))
    conn.commit()
    conn.close()
    return get_settings()
