import os
import sys
import time
import subprocess
import webbrowser
import threading

# Reconfigure stdout/stderr to support emojis in Windows console
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8')


def run_backend():
    print("🐾 Starting FastAPI backend server...")
    backend_dir = os.path.join(os.path.dirname(__file__), "backend")
    # Path to virtual env python
    venv_python = os.path.join(os.path.dirname(__file__), ".venv", "Scripts", "python.exe")
    if not os.path.exists(venv_python):
        venv_python = sys.executable # fallback
        
    cmd = [venv_python, "-m", "uvicorn", "backend.main:app", "--host", "127.0.0.1", "--port", "8000"]
    try:
        subprocess.run(cmd, check=True)
    except KeyboardInterrupt:
        pass
    except Exception as e:
        print(f"Backend error: {e}")

def run_frontend():
    print("🐾 Starting Vite frontend server...")
    frontend_dir = os.path.join(os.path.dirname(__file__), "frontend")
    # run npm run dev
    try:
        # shell=True is required for Windows to run npm command
        subprocess.run(["npm", "run", "dev"], cwd=frontend_dir, shell=True, check=True)
    except KeyboardInterrupt:
        pass
    except Exception as e:
        print(f"Frontend error: {e}")

def kill_process_on_port(port):
    if sys.platform != "win32":
        try:
            result = subprocess.run(
                ["lsof", "-t", f"-i:{port}"],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            pids = result.stdout.strip().split()
            for pid in pids:
                if pid:
                    print(f"🐾 Port {port} is in use by PID {pid}. Terminating process...")
                    subprocess.run(["kill", "-9", pid])
        except Exception:
            pass
        return

    try:
        result = subprocess.run(
            ["netstat", "-ano"], 
            stdout=subprocess.PIPE, 
            stderr=subprocess.PIPE, 
            text=True, 
            check=True
        )
        for line in result.stdout.splitlines():
            if f":{port}" in line and "LISTENING" in line:
                parts = line.strip().split()
                if len(parts) >= 5:
                    pid = parts[-1]
                    print(f"🐾 Port {port} is in use by PID {pid}. Releasing port...")
                    subprocess.run(["taskkill", "/F", "/PID", pid], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    except Exception as e:
        print(f"⚠️ Could not automatically release port {port}: {e}")

if __name__ == "__main__":
    # Ensure working directory is workspace root
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Check that python requirements are installed, or install them
    venv_pip = os.path.join(".venv", "Scripts", "pip.exe")
    if os.path.exists(venv_pip):
        print("🐾 Checking backend package requirements from requirements.txt...")
        subprocess.run([venv_pip, "install", "-r", "requirements.txt", "--pre", "--quiet"])

    # Release ports if they are already occupied by previous runs
    print("🐾 Ensuring ports 8000 and 5173 are free...")
    kill_process_on_port(8000)
    kill_process_on_port(5173)


    # Start servers in threads
    backend_thread = threading.Thread(target=run_backend, daemon=True)
    frontend_thread = threading.Thread(target=run_frontend, daemon=True)
    
    backend_thread.start()
    frontend_thread.start()
    
    # Wait for servers to initialize
    time.sleep(3)
    
    print("\n✨ SyncKitten is now running! ✨")
    print("👉 Frontend: http://localhost:5173")
    print("👉 Backend API: http://127.0.0.1:8000")
    print("Press Ctrl+C to terminate both servers. 🐾\n")
    
    webbrowser.open("http://localhost:5173")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping SyncKitten... Bye bye! 🐾💤")
