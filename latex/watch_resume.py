import subprocess
import time
from pathlib import Path
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

LATEX_DIR = Path(__file__).parent
RESUME_TEX = LATEX_DIR / "resume.tex"
SECTIONS_DIR = LATEX_DIR / "sections"
BUILD_SCRIPT = LATEX_DIR / "build_resume.sh"

class ResumeChangeHandler(FileSystemEventHandler):
    def on_modified(self, event):
        # Check if the modified file is the main resume file or any file in the sections directory
        src_path_str = str(event.src_path)
        if src_path_str == str(RESUME_TEX) or (
            SECTIONS_DIR in Path(src_path_str).parents and src_path_str.endswith('.tex')
        ):
            print(f"[watch_resume] Detected change in {src_path_str}")
            self.run_build_script()

    def run_build_script(self):
        print(f"[watch_resume] Running build script: {BUILD_SCRIPT}")
        try:
            result = subprocess.run(["bash", str(BUILD_SCRIPT)], cwd=str(LATEX_DIR), capture_output=True, text=True)
            print(f"[watch_resume] Build script output:\n{result.stdout}")
            if result.stderr:
                print(f"[watch_resume] Build script errors:\n{result.stderr}")
        except Exception as e:
            print(f"[watch_resume] Error running build script: {e}")

def main():
    print("[watch_resume] Starting LaTeX resume watcher...")
    print(f"[watch_resume] Watching: {RESUME_TEX} and all files in {SECTIONS_DIR}")
    event_handler = ResumeChangeHandler()
    observer = Observer()
    observer.schedule(event_handler, str(LATEX_DIR), recursive=True)  # Watch recursively to include sections dir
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
