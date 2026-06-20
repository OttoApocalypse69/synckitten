# SyncKitten 🐾✨

A super cute, kawaii word-by-word lyrics alignment studio powered by Whisper and DirectML! Sync your favorite tracks, review them in a bouncy interactive UI, and publish them directly to LRCLIB.

---

## 🌸 Features

*   **Word-Level Synchronization**: Harnesses `stable-whisper` to map lyrics text to audio timings word-by-word.
*   **Failed-Alignment Coded Backup**: Whisper skipped some words or lines? Our linear interpolation engine automatically estimates and maps skipped words based on surrounding timings so they are never missing!
*   **AMD GPU DirectML Accelerated**: Special patches built-in to bypass DirectML reflection padding and sparse buffer transfer crashes on AMD GPUs.
*   **Smart Multi-Model Selection**: Choose anything from `Tiny` (super fast) up to `Large V3` (genius). The pipeline dynamically adjusts Mel Spectrogram bins (80 vs 128 channels) depending on the selected model size.
*   **Automatic LRCLIB Integration**: Auto-fetches unsynced popular songs, solves the cryptographic Proof-of-Work challenge, and publishes synced LRC lyrics directly to LRCLIB.
*   **Cute Kawaii UI/UX**:
    *   🐱 **Mascot Buddies**: Choose your companion (Mimi the Kitten, Kuma the Alignment Bear, or Usagi the Time Bunny) to guide you.
    *   🎶 **Web Audio Synthesizer**: Plays custom retro gaming bubble chimes, laser blips, and level-up sounds on interactions.
    *   🎨 **Pastel Themes**: Swap between Strawberry Pink 🌸, Matcha Mint Green 🍵, and Cotton Candy Grape 🍇.
    *   ✨ **Particle Sparkles**: Burst pastel stars and hearts across the screen when approving and publishing synced lyrics.

---

## 🐻 Meet the Mascots

*   🐱 **Mimi**: The cute white kitten who loves to watch the alignment queue.
*   🐻 **Kuma**: The chubby brown bear who keeps your GPU cool and happy.
*   🐰 **Usagi**: The energetic pink bunny who wiggles faster when the animations are running.

---

## 🛠️ Installation & Run

### Prerequisites
*   Python 3.8+
*   Node.js (for frontend Vite server)
*   FFmpeg (installed and added to your system PATH)

### Quick Start
1.  Clone the repository:
    ```bash
    git clone https://github.com/OttoApocalypse69/synckitten.git
    cd synckitten
    ```
2.  Set up the Python Virtual Environment:
    ```bash
    python -m venv .venv
    ```
3.  Launch the application using our automated runner:
    ```bash
    .venv\Scripts\python.exe run_app.py
    ```
    This script will:
    *   Check and install required Python packages (`fastapi`, `uvicorn`, `yt-dlp`, etc.).
    *   Launch the FastAPI backend server on [http://127.0.0.1:8000](http://127.0.0.1:8000).
    *   Launch the Vite frontend server on [http://localhost:5173](http://localhost:5173).
    *   Automatically open the web app in your browser.

---

## 🍵 Tech Stack

*   **Backend**: FastAPI (Python), PyTorch (DirectML), stable-whisper, SQLite, yt-dlp.
*   **Frontend**: React (Vite), Web Audio API (for chimes), custom CSS (Kawaii styling), CSS animations.
