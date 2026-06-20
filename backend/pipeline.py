import os
import time
import json
import traceback
import threading
import torch
import yt_dlp
from typing import Dict, List, Any, Optional

from backend.database import update_song, get_songs, get_settings

TEMP_AUDIO_DIR = os.path.join(os.path.dirname(__file__), "temp_audio")
os.makedirs(TEMP_AUDIO_DIR, exist_ok=True)

LOG_FILE = os.path.join(os.path.dirname(__file__), "pipeline.log")
ERROR_LOG_FILE = os.path.join(os.path.dirname(__file__), "error_log.txt")

# Global lock for pipeline thread coordination
pipeline_lock = threading.Lock()
pipeline_thread: Optional[threading.Thread] = None
pipeline_should_run = False

def log_message(message: str) -> None:
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    formatted = f"[{timestamp}] {message}\n"
    print(formatted.strip())
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(formatted)
    except Exception:
        pass

def log_error(song_id: str, artist: str, title: str, error_msg: str) -> None:
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    formatted = f"[{timestamp}] Song ID: {song_id} | {artist} - {title}\nError: {error_msg}\n{'-'*40}\n"
    try:
        with open(ERROR_LOG_FILE, "a", encoding="utf-8") as f:
            f.write(formatted)
    except Exception:
        pass

def format_timestamp(seconds: float) -> str:
    m = int(seconds // 60)
    s = int(seconds % 60)
    ms = int(round((seconds - int(seconds)) * 100))
    if ms == 100:
        s += 1
        ms = 0
    if s == 60:
        m += 1
        s = 0
    return f"{m:02d}:{s:02d}.{ms:02d}"

def download_audio(song_id: str, artist: str, title: str) -> str:
    query = f"{artist} {title} Audio"
    log_message(f"Searching and downloading audio for: '{artist} - {title}'")
    
    out_template = os.path.join(TEMP_AUDIO_DIR, f"{song_id}.%(ext)s")
    
    ydl_opts = {
        'format': 'bestaudio/best',
        'outtmpl': out_template,
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }],
        'quiet': True,
        'no_warnings': True,
        'default_search': 'ytsearch1',
    }
    
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(query, download=True)
        # yt-dlp search returns entries list if searching
        if 'entries' in info and len(info['entries']) > 0:
            video_info = info['entries'][0]
        else:
            video_info = info
            
        duration = video_info.get("duration", 0)
        
    expected_path = os.path.join(TEMP_AUDIO_DIR, f"{song_id}.mp3")
    if not os.path.exists(expected_path):
        raise FileNotFoundError(f"Failed to find downloaded audio at: {expected_path}")
        
    log_message(f"Downloaded audio successfully. Duration: {duration}s")
    return expected_path, duration

def post_process_alignment(original_lyrics: str, aligned_words_list: List[Dict[str, Any]], duration: float) -> tuple[str, List[Dict[str, Any]]]:
    """
    Ensures every single word in the original lyrics is preserved in the final output.
    If the model skipped or missed some words, we linearly interpolate their timestamps
    using the surrounding successfully aligned words in the same line as bounds.
    """
    import re
    import difflib
    
    # 1. Parse original lyrics into lines and words
    original_lines = [line.strip() for line in original_lyrics.split("\n")]
    # Keep track of empty lines to preserve them in LRC, but for words mapping we only care about non-empty lines
    non_empty_lines = []
    line_mappings = [] # maps index in non_empty_lines to original_lines index
    for idx, line in enumerate(original_lines):
        if line:
            non_empty_lines.append(line)
            line_mappings.append(idx)
            
    if not non_empty_lines:
        return "", []
        
    # Prepare original words metadata
    original_words_meta = []
    for ne_idx, line in enumerate(non_empty_lines):
        words = line.split()
        for w_idx, w in enumerate(words):
            original_words_meta.append({
                "word": w,
                "line_idx": ne_idx,
                "word_idx": w_idx,
                "original_line_idx": line_mappings[ne_idx],
                "start": None,
                "end": None
            })
            
    # 2. Map aligned words to original words
    def clean_word(w: str) -> str:
        return re.sub(r'[^\w]', '', w).lower()
        
    can_do_line_by_line = True
    if not aligned_words_list:
        can_do_line_by_line = False
    else:
        for w in aligned_words_list:
            l_idx = w.get("line_idx")
            if l_idx is None or l_idx < 0 or l_idx >= len(non_empty_lines):
                can_do_line_by_line = False
                break
                
    if can_do_line_by_line:
        # Group aligned words by line_idx
        aligned_by_line = {}
        for w in aligned_words_list:
            l_idx = w["line_idx"]
            if l_idx not in aligned_by_line:
                aligned_by_line[l_idx] = []
            aligned_by_line[l_idx].append(w)
            
        # Match line-by-line
        for ne_idx, line in enumerate(non_empty_lines):
            line_words_meta = [w for w in original_words_meta if w["line_idx"] == ne_idx]
            line_aligned = aligned_by_line.get(ne_idx, [])
            
            orig_cleaned = [clean_word(w["word"]) for w in line_words_meta]
            aligned_cleaned = [clean_word(w["word"]) for w in line_aligned]
            
            matcher = difflib.SequenceMatcher(None, orig_cleaned, aligned_cleaned)
            matching_blocks = matcher.get_matching_blocks()
            
            for block in matching_blocks:
                orig_start = block.a
                aligned_start = block.b
                size = block.size
                for i in range(size):
                    orig_idx = orig_start + i
                    align_idx = aligned_start + i
                    if orig_idx < len(line_words_meta) and align_idx < len(line_aligned):
                        line_words_meta[orig_idx]["start"] = line_aligned[align_idx]["start"]
                        line_words_meta[orig_idx]["end"] = line_aligned[align_idx]["end"]
    else:
        # Fallback: Global SequenceMatcher
        orig_cleaned = [clean_word(w["word"]) for w in original_words_meta]
        aligned_cleaned = [clean_word(w["word"]) for w in aligned_words_list]
        
        matcher = difflib.SequenceMatcher(None, orig_cleaned, aligned_cleaned)
        matching_blocks = matcher.get_matching_blocks()
        
        for block in matching_blocks:
            orig_start = block.a
            aligned_start = block.b
            size = block.size
            for i in range(size):
                orig_idx = orig_start + i
                align_idx = aligned_start + i
                if orig_idx < len(original_words_meta) and align_idx < len(aligned_words_list):
                    original_words_meta[orig_idx]["start"] = aligned_words_list[align_idx]["start"]
                    original_words_meta[orig_idx]["end"] = aligned_words_list[align_idx]["end"]
                
    # 3. Determine time boundaries for each non-empty line
    line_starts = [None] * len(non_empty_lines)
    line_ends = [None] * len(non_empty_lines)
    
    for ne_idx in range(len(non_empty_lines)):
        line_aligned = [w for w in original_words_meta if w["line_idx"] == ne_idx and w["start"] is not None]
        if line_aligned:
            line_starts[ne_idx] = min(w["start"] for w in line_aligned)
            line_ends[ne_idx] = max(w["end"] for w in line_aligned)
            
    # Interpolate boundaries for lines with NO aligned words
    if all(s is None for s in line_starts):
        start_buf = 3.0
        end_buf = max(5.0, duration * 0.1)
        if duration <= start_buf + end_buf:
            start_buf = 0.0
            end_buf = 0.0
            avail = duration
        else:
            avail = duration - start_buf - end_buf
            
        line_dur = avail / len(non_empty_lines)
        for ne_idx in range(len(non_empty_lines)):
            line_starts[ne_idx] = start_buf + ne_idx * line_dur
            line_ends[ne_idx] = start_buf + (ne_idx + 1) * line_dur
    else:
        # Fill in None boundaries
        n = len(non_empty_lines)
        i = 0
        while i < n:
            if line_starts[i] is None:
                start_block = i
                while i < n and line_starts[i] is None:
                    i += 1
                end_block = i - 1
                
                left_time = 0.0
                if start_block > 0:
                    left_time = line_ends[start_block - 1]
                    
                right_time = duration
                if end_block < n - 1:
                    right_time = line_starts[end_block + 1]
                    
                if right_time < left_time:
                    right_time = left_time
                    
                block_len = end_block - start_block + 1
                gap = right_time - left_time
                segment = gap / (block_len + 1)
                
                for j in range(block_len):
                    idx = start_block + j
                    line_starts[idx] = left_time + (j + 0.5) * segment
                    line_ends[idx] = left_time + (j + 1.5) * segment
            else:
                i += 1
                
    # 4. Within each line, interpolate timestamps for any unaligned words.
    for ne_idx in range(len(non_empty_lines)):
        line_words = [w for w in original_words_meta if w["line_idx"] == ne_idx]
        if not line_words:
            continue
            
        num_words = len(line_words)
        w_i = 0
        while w_i < num_words:
            if line_words[w_i]["start"] is None:
                start_w_idx = w_i
                while w_i < num_words and line_words[w_i]["start"] is None:
                    w_i += 1
                end_w_idx = w_i - 1
                
                t_left = line_starts[ne_idx]
                if start_w_idx > 0:
                    t_left = line_words[start_w_idx - 1]["end"]
                    
                t_right = line_ends[ne_idx]
                if end_w_idx < num_words - 1:
                    t_right = line_words[end_w_idx + 1]["start"]
                    
                if t_right < t_left:
                    t_right = t_left
                    
                m = end_w_idx - start_w_idx + 1
                slice_size = (t_right - t_left) / m
                for j in range(m):
                    idx = start_w_idx + j
                    w_start = t_left + j * slice_size
                    w_end = w_start + slice_size * 0.9
                    line_words[idx]["start"] = round(w_start, 2)
                    line_words[idx]["end"] = round(w_end, 2)
            else:
                w_i += 1
                
    # 5. Build final output lists
    final_words = []
    for w in original_words_meta:
        final_words.append({
            "word": w["word"],
            "start": round(w["start"], 2),
            "end": round(w["end"], 2),
            "line_idx": w["original_line_idx"]
        })
        
    lrc_lines = []
    for idx, line in enumerate(original_lines):
        if not line:
            lrc_lines.append("")
            continue
            
        words_in_line = [w for w in final_words if w["line_idx"] == idx]
        if not words_in_line:
            lrc_lines.append(f"[{format_timestamp(0.0)}] {line}")
            continue
            
        line_start = words_in_line[0]["start"]
        lrc_line = f"[{format_timestamp(line_start)}]"
        for w in words_in_line:
            lrc_line += f" <{format_timestamp(w['start'])}>{w['word']}"
        lrc_lines.append(lrc_line)
        
    lrc_content = "\n".join(lrc_lines)
    return lrc_content, final_words

def run_simulation_alignment(song: Dict[str, Any], duration: float) -> tuple[str, List[Dict[str, Any]]]:
    log_message(f"[SIMULATION] Aligning: {song['artist']} - {song['title']}")
    lyrics_text = song["lyrics"]
    lines = [line.strip() for line in lyrics_text.split("\n") if line.strip()]
    
    if not lines:
        return "", []
        
    # Disperse lines across 80% of the duration
    start_buffer = 3.0
    end_buffer = max(5.0, duration * 0.1)
    available_time = max(10.0, duration - start_buffer - end_buffer)
    
    line_duration = available_time / len(lines)
    
    words_data = []
    lrc_lines = []
    
    for line_idx, line in enumerate(lines):
        line_start = start_buffer + (line_idx * line_duration)
        line_words = line.split()
        if not line_words:
            continue
            
        word_duration = (line_duration * 0.8) / len(line_words)
        
        # Build LRC line
        lrc_line = f"[{format_timestamp(line_start)}]"
        
        for word_idx, w in enumerate(line_words):
            w_start = line_start + (word_idx * word_duration)
            w_end = w_start + (word_duration * 0.9)
            
            lrc_line += f" <{format_timestamp(w_start)}>{w}"
            
            words_data.append({
                "word": w,
                "start": round(w_start, 2),
                "end": round(w_end, 2),
                "line_idx": line_idx
            })
            
        lrc_lines.append(lrc_line)
        
    lrc_content = "\n".join(lrc_lines)
    time.sleep(3) # Simulate some processing time
    log_message(f"[SIMULATION] Alignment completed for: {song['artist']} - {song['title']}")
    return lrc_content, words_data

def run_directml_alignment(song: Dict[str, Any], audio_path: str, model_name: str = "tiny", duration: float = 300.0) -> tuple[str, List[Dict[str, Any]]]:
    log_message(f"[DirectML] Initializing stable-whisper on AMD GPU via DirectML (model: {model_name})...")
    import torch_directml
    import stable_whisper
    import whisper
    import whisper.timing
    import stable_whisper.timing
    
    # Save original median_filter
    original_whisper_medfilt = whisper.timing.median_filter
    original_stable_medfilt = getattr(stable_whisper.timing, "median_filter", None)
    
    # Define CPU fallback median filter
    def patched_median_filter(x, filter_width):
        device = x.device
        x_cpu = x.cpu()
        res_cpu = original_whisper_medfilt(x_cpu, filter_width)
        return res_cpu.to(device)
        
    # Apply monkey patches to bypass DirectML F.pad reflection crash
    whisper.timing.median_filter = patched_median_filter
    if original_stable_medfilt is not None:
        stable_whisper.timing.median_filter = patched_median_filter
        
    device = torch_directml.device()
    log_message(f"[DirectML] Loading Whisper model '{model_name}' on CPU to perform language detection...")
    
    # Load model on CPU first
    model = stable_whisper.load_model(model_name, device="cpu")
    
    # Run CPU language detection from the audio
    log_message("[DirectML] Detecting spoken language from audio...")
    audio = whisper.load_audio(audio_path)
    audio_segment = whisper.pad_or_trim(audio)
    mel = whisper.log_mel_spectrogram(audio_segment, n_mels=model.dims.n_mels)
    _, probs = model.detect_language(mel)
    detected_lang = max(probs, key=probs.get)
    log_message(f"[DirectML] Spoken language detected: '{detected_lang}'")
    
    # Save sparse alignment_heads on CPU and delete it from buffers to prevent to(device) crash
    alignment_heads_cpu = model.alignment_heads.to("cpu")
    if "alignment_heads" in model._buffers:
        del model._buffers["alignment_heads"]
        
    # Move parameters to DirectML GPU
    log_message(f"[DirectML] Moving model to {device}...")
    model.to(device)
    
    # Restore sparse alignment_heads on CPU (stable_whisper timing indices check is CPU-safe)
    model.alignment_heads = alignment_heads_cpu
    log_message("[DirectML] Model moved successfully!")
    
    log_message("[DirectML] Aligning original lyrics text to the audio...")
    # stable-whisper align aligns the text lines
    lyrics_text = song["lyrics"]
    
    # Run the alignment (pass as single string to avoid tokenizer TypeErrors, using detected language)
    result = model.align(audio_path, lyrics_text, language=detected_lang)
    
    words_data = []
    lrc_lines = []
    
    for line_idx, segment in enumerate(result.segments):
        if not segment.words:
            continue
        line_start = segment.start
        lrc_line = f"[{format_timestamp(line_start)}]"
        
        for word in segment.words:
            w_start = word.start
            w_end = word.end
            w_text = word.word.strip()
            
            lrc_line += f" <{format_timestamp(w_start)}>{w_text}"
            words_data.append({
                "word": w_text,
                "start": round(w_start, 2),
                "end": round(w_end, 2),
                "line_idx": line_idx
            })
        lrc_lines.append(lrc_line)
        
    log_message(f"[DirectML] Alignment completed successfully for: {song['artist']} - {song['title']}")
    return post_process_alignment(song["lyrics"], words_data, duration)

def run_whisperx_alignment(song: Dict[str, Any], audio_path: str, model_name: str = "tiny", duration: float = 300.0) -> tuple[str, List[Dict[str, Any]]]:
    log_message(f"[WhisperX] Initializing WhisperX alignment (model: {model_name})...")
    import whisperx
    
    device = "cuda" if torch.cuda.is_available() else "cpu"
    log_message(f"[WhisperX] Using device: {device}")
    
    # Load WhisperX transcription model
    log_message(f"[WhisperX] Loading transcription model '{model_name}'...")
    model = whisperx.load_model(model_name, device, compute_type="float32")
    
    # Transcribe audio
    log_message("[WhisperX] Transcribing audio...")
    audio = whisperx.load_audio(audio_path)
    result = model.transcribe(audio, batch_size=16)
    
    # Load Alignment model
    lang = result["language"]
    log_message(f"[WhisperX] Loading forced alignment model for language: '{lang}'...")
    model_a, metadata = whisperx.load_align_model(language_code=lang, device=device)
    
    log_message("[WhisperX] Performing alignment mapping...")
    aligned_result = whisperx.align(result["segments"], model_a, metadata, audio, device, return_char_alignments=False)
    
    words_data = []
    lrc_lines = []
    
    # Try to map aligned result back to the original lyrics line-by-line,
    # or build the LRC from aligned transcription segments
    for line_idx, segment in enumerate(aligned_result["segments"]):
        line_start = segment.get("start", 0.0)
        lrc_line = f"[{format_timestamp(line_start)}]"
        
        for word in segment.get("words", []):
            w_text = word.get("word", "").strip()
            w_start = word.get("start")
            w_end = word.get("end")
            
            # WhisperX might fail to align some words (they won't have start/end)
            if w_start is None:
                continue
                
            lrc_line += f" <{format_timestamp(w_start)}>{w_text}"
            words_data.append({
                "word": w_text,
                "start": round(w_start, 2),
                "end": round(w_end, 2),
                "line_idx": line_idx
            })
        lrc_lines.append(lrc_line)
        
    log_message(f"[WhisperX] Alignment completed successfully for: {song['artist']} - {song['title']}")
    return post_process_alignment(song["lyrics"], words_data, duration)

def process_single_song(song: Dict[str, Any], mode: str, model_name: str = "tiny") -> None:
    song_id = song["id"]
    artist = song["artist"]
    title = song["title"]
    
    update_song(song_id, {"status": "syncing", "error_message": ""})
    log_message(f"=== Starting Processing for: {artist} - {title} ===")
    
    audio_path = None
    try:
        # Step B: Download Audio
        audio_path, duration = download_audio(song_id, artist, title)
        update_song(song_id, {"audio_path": audio_path, "duration": duration})
        
        # Step C: AI Alignment
        if mode == "simulation":
            lrc, words = run_simulation_alignment(song, duration)
        elif mode == "directml":
            lrc, words = run_directml_alignment(song, audio_path, model_name, duration)
        elif mode == "whisperx":
            lrc, words = run_whisperx_alignment(song, audio_path, model_name, duration)
        else:
            raise ValueError(f"Unknown alignment mode: {mode}")
            
        # Step D: Save and Set status to Pending Review
        update_song(song_id, {
            "status": "pending_review",
            "lrc": lrc,
            "words": words
        })
        log_message(f"Successfully synchronized: '{artist} - {title}'. Pending user review! 💖")
        
    except Exception as e:
        error_msg = str(e)
        stack = traceback.format_exc()
        log_message(f"CRITICAL ERROR on '{artist} - {title}': {error_msg}")
        log_error(song_id, artist, title, f"{error_msg}\n{stack}")
        
        # Cleanup audio on error
        if audio_path and os.path.exists(audio_path):
            try:
                os.remove(audio_path)
            except Exception:
                pass
                
        update_song(song_id, {
            "status": "error",
            "error_message": error_msg,
            "audio_path": ""
        })

def pipeline_loop() -> None:
    global pipeline_should_run, pipeline_thread
    log_message("Pipeline background thread started. Entering queue checking loop...")
    
    while True:
        with pipeline_lock:
            # If this thread is no longer the active pipeline thread, or if stopped
            if not pipeline_should_run or threading.current_thread() != pipeline_thread:
                log_message("Pipeline stop signal received or thread superseded. Stopping thread.")
                break
                
        # Load db and check settings
        settings = get_settings()
        if not settings.get("pipeline_running", False):
            # If database settings say stopped, update thread should_run and exit
            with pipeline_lock:
                pipeline_should_run = False
            log_message("Database settings stopped pipeline. Stopping thread.")
            break
            
        # Find the next queued song
        songs = get_songs()
        queued_songs = [s for s in songs if s["status"] == "queued"]
        
        if queued_songs:
            song = queued_songs[0]
            mode = settings.get("mode", "simulation")
            model_name = settings.get("whisper_model", "tiny")
            try:
                process_single_song(song, mode, model_name)
            except Exception as e:
                log_message(f"Unexpected pipeline outer error: {e}")
            
            # Step 3 Thermal / API buffer: protect card & IP rate limits
            log_message("Cooling down graphics card / API buffer (5 seconds)... 🐾")
            time.sleep(5)
        else:
            # Sleep a bit and check again
            time.sleep(2)
 
def start_pipeline() -> bool:
    global pipeline_thread, pipeline_should_run
    with pipeline_lock:
        # Check if already running and the thread is actually active
        if pipeline_should_run and pipeline_thread and pipeline_thread.is_alive():
            return False # Already running
            
        pipeline_should_run = True
        # Mark running in database
        from backend.database import update_settings
        update_settings({"pipeline_running": True})
        
        pipeline_thread = threading.Thread(target=pipeline_loop, daemon=True)
        pipeline_thread.start()
        log_message("Pipeline background thread spawned! 🚀")
        return True
 
def stop_pipeline() -> bool:
    global pipeline_should_run
    with pipeline_lock:
        if not pipeline_should_run:
            return False
            
        pipeline_should_run = False
        from backend.database import update_settings
        update_settings({"pipeline_running": False})
        log_message("Pipeline stop signal sent! 🛑")
        return True

def get_pipeline_logs(lines_count: int = 100) -> List[str]:
    if not os.path.exists(LOG_FILE):
        return ["No logs available yet. Add a song or start the pipeline! 🌸"]
    try:
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            lines = f.readlines()
            return [line.strip() for line in lines[-lines_count:]]
    except Exception as e:
        return [f"Error reading logs: {e}"]
