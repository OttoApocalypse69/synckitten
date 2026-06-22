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

## 🛠️ Windows Installation Guide

Follow these step-by-step instructions to get everything set up on your machine!

### Step 1: Install Git 🐙
1. Download the installer from the [official Git Website](https://git-scm.com/download/win).
2. Run the installer and click **Next** through the setup (default settings are perfect).
3. Open your terminal (PowerShell or Command Prompt) and verify it's working:
   ```bash
   git --version
   ```

### Step 2: Install Python 🐍
1. Download Python 3.11 (recommended) from the [Python Downloads Page](https://www.python.org/downloads/).
2. **CRITICAL STEP**: When running the installer, make sure to check the box that says **"Add Python to PATH"** at the bottom of the window before clicking Install.
3. Verify Python is installed correctly:
   ```bash
   python --version
   pip --version
   ```

### Step 3: Install Node.js 🟢
1. Download the LTS installer from the [Node.js Official Site](https://nodejs.org/).
2. Run the installer and click through the setup.
3. Verify Node.js and npm are working:
   ```bash
   node -v
   npm -v
   ```

### Step 4: Install FFmpeg 🎬
Whisper and audio extraction require FFmpeg to read audio files.
1. Open PowerShell **as Administrator** and run this command:
   ```powershell
   winget install Gyan.FFmpeg
   ```
   *(Or download the build from [gyan.dev](https://www.gyan.dev/ffmpeg/builds/) and add its `bin` folder manually to your Windows System Environment Variables `PATH`).*
2. Close and reopen your terminal, then verify it is recognized:
   ```bash
   ffmpeg -version
   ```

---

## 🚀 Automatic Setup & Run

Once you clone the repository, you can set up the entire environment and launch the app with a single script:

1. **Clone the Repo**:
   ```bash
   git clone https://github.com/OttoApocalypse69/synckitten.git
   cd synckitten
   ```

2. **Run the Installer**:
   Double-click **`setup.bat`** (or run it in terminal):
   ```bash
   setup.bat
   ```
   This will:
   *   Verify Python, Git, and Node.js are installed.
   *   Help you install FFmpeg via `winget` if missing.
   *   Create the Python virtual environment (`.venv`) and install all backend requirements (`stable-whisper`, `torch-directml`, etc.).
   *   Run `npm install` for frontend packages.
   *   Launch the FastAPI and Vite servers, then automatically open the studio in your browser!

*(Note: For subsequent launches, you can also just double-click `setup.bat` or run `.venv\Scripts\python.exe run_app.py` directly).*

---

## 🍵 Tech Stack

*   **Backend**: FastAPI (Python), PyTorch (DirectML), stable-whisper, SQLite, yt-dlp.
*   **Frontend**: React (Vite), Web Audio API (for chimes), custom CSS (Kawaii styling), CSS animations.
