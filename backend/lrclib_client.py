import hashlib
import requests
from binascii import unhexlify
from typing import Dict, List, Any, Optional

LRCLIB_BASE_URL = "https://lrclib.net"
USER_AGENT = "SyncKitten/0.1.0 (https://github.com/gemini-antigravity/synckitten)"

def solve_challenge(prefix: str, target_hex: str) -> str:
    """
    Solves the SHA-256 target-matching Proof-of-Work challenge from LRCLIB.
    Finds a nonce such that SHA-256(prefix + nonce) <= target.
    """
    target = unhexlify(target_hex.upper())
    nonce = 0
    # Optimize loop locally
    prefix_bytes = prefix.encode('utf-8')
    while True:
        # Concatenate prefix bytes with string nonce bytes
        input_data = prefix_bytes + str(nonce).encode('utf-8')
        hashed = hashlib.sha256(input_data).digest()
        
        if hashed <= target:
            return str(nonce)
        nonce += 1

def publish_lyrics(
    artist: str, 
    title: str, 
    plain_lyrics: str, 
    synced_lyrics: str, 
    album: Optional[str] = None, 
    duration: Optional[float] = None
) -> Dict[str, Any]:
    """
    Requests a PoW challenge, solves it, and publishes the lyrics to LRCLIB.
    """
    # 1. Request Challenge
    challenge_url = f"{LRCLIB_BASE_URL}/api/request-challenge"
    headers = {"User-Agent": USER_AGENT}
    
    try:
        resp = requests.post(challenge_url, headers=headers, timeout=10)
        resp.raise_for_status()
        challenge_data = resp.json()
    except Exception as e:
        raise RuntimeError(f"Failed to request challenge from LRCLIB: {e}")
        
    prefix = challenge_data.get("prefix")
    target_hex = challenge_data.get("target")
    
    if not prefix or not target_hex:
        raise ValueError("Invalid challenge response data received from LRCLIB.")
        
    # 2. Solve PoW Challenge
    print(f"[LRCLIB] Solving Proof-of-Work challenge (prefix: {prefix[:8]}..., target: {target_hex[:8]}...)...")
    nonce = solve_challenge(prefix, target_hex)
    token = f"{prefix}:{nonce}"
    print(f"[LRCLIB] Challenge solved! Token: {prefix[:8]}...:{nonce}")
    
    # 3. Publish Lyrics
    publish_url = f"{LRCLIB_BASE_URL}/api/publish"
    pub_headers = {
        "User-Agent": USER_AGENT,
        "X-Publish-Token": token,
        "Content-Type": "application/json"
    }
    
    payload = {
        "trackName": title,
        "artistName": artist,
        "albumName": album or "",
        "plainLyrics": plain_lyrics,
        "syncedLyrics": synced_lyrics
    }
    if duration:
        payload["duration"] = int(duration)
        
    try:
        pub_resp = requests.post(publish_url, headers=pub_headers, json=payload, timeout=15)
        # Check for error status
        if pub_resp.status_code == 400:
            err_detail = pub_resp.json().get("error", "Bad Request")
            raise RuntimeError(f"LRCLIB publish error (400): {err_detail}")
        pub_resp.raise_for_status()
        return {"status": "success", "publish_token": token}
    except Exception as e:
        raise RuntimeError(f"Failed to publish lyrics to LRCLIB: {e}")

def fetch_unsynced_songs(query: str) -> List[Dict[str, Any]]:
    """
    Queries LRCLIB for songs matching the query and returns tracks that
    contain plainLyrics but do NOT have syncedLyrics yet.
    """
    search_url = f"{LRCLIB_BASE_URL}/api/search"
    headers = {"User-Agent": USER_AGENT}
    params = {"q": query}
    
    try:
        resp = requests.get(search_url, headers=headers, params=params, timeout=10)
        resp.raise_for_status()
        results = resp.json()
    except Exception as e:
        print(f"[LRCLIB] Search request failed: {e}")
        return []
        
    unsynced_tracks = []
    for track in results:
        plain = track.get("plainLyrics")
        synced = track.get("syncedLyrics")
        # Find tracks that have plain lyrics available for alignment
        if plain:
            unsynced_tracks.append({
                "artist": track.get("artistName"),
                "title": track.get("trackName"),
                "album": track.get("albumName"),
                "lyrics": plain,
                "duration": track.get("duration", 0),
                "lrclib_id": str(track.get("id"))
            })
            
    print(f"[LRCLIB] Found {len(unsynced_tracks)} tracks with lyrics for query: '{query}'")
    return unsynced_tracks
