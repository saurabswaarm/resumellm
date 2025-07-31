import subprocess
import time
from pathlib import Path
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

LATEX_DIR = Path(__file__).parent
RESUME_TEX = LATEX_DIR / "resume.tex"
BUILD_SCRIPT = LATEX_DIR / "build_resume.sh"

class ResumeChangeHandler(FileSystemEventHandler):
    def on_modified(self, event):
        if event.src_path == str(RESUME_TEX):
            print(f"[watch_resume] Detected change in {RESUME_TEX}")
            self.run_build_script()

    def run_build_script(self):
        print(f"[watch_resume] Running build script: {BUILD_SCRIPT}")
        try:
            result = subprocess.run(["bash", str(BUILD_SCRIPT)], cwd=LATEX_DIR, capture_output=True, text=True)
            print(f"[watch_resume] Build script output:\n{result.stdout}")
            if result.stderr:
                print(f"[watch_resume] Build script errors:\n{result.stderr}")
        except Exception as e:
            print(f"[watch_resume] Error running build script: {e}")

def main():
    print("[watch_resume] Starting LaTeX resume watcher...")
    print(f"[watch_resume] Watching: {RESUME_TEX}")
    event_handler = ResumeChangeHandler()
    observer = Observer()
    observer.schedule(event_handler, str(LATEX_DIR), recursive=False)
    observer.start()
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("[watch_resume] Stopping watcher.")
        observer.stop()
    observer.join()

if __name__ == "__main__":
    main()
