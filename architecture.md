# Root Architecture Document

# Resume Tailoring & LaTeX Generation App

A Python-only, local, headless tool. Reads resume and job description files from `input/`, tailors the resume to a job using an LLM, and outputs LaTeX and PDF files in `output/`.

---
```plaintext
[Input Folder (./input)]
     |       |
     |       +-- resume1.docx/pdf/txt
     |       +-- jobdesc1.docx/pdf/txt
     |
     v
[Python Script/Service (run with UV, Docker)]
     |
     v
[Processing Pipeline]
     |
     v
[Output Folder (./output)]
           |
           +-- job_YYYYMMDD_HHMMSS/
                 |
                 +-- parsed_resume.json
                 +-- parsed_jobdesc.json
                 +-- extracted_keywords.json
                 +-- tailored_resume.json
                 +-- tailored_resume.tex
                 +-- tailored_resume.pdf
```

---

## Directory Structure

```plaintext
repo-root/
├── input/
│   ├── resume1.pdf
│   ├── jobdesc1.pdf
│   └── ... (add more file pairs)
├── output/
│   ├── job_YYYYMMDD_HHMMSS/
│   │   ├── parsed_jobdesc.json
│   │   ├── parsed_resume.json
│   │   ├── extracted_keywords.json
│   │   ├── tailored_resume.json
│   │   ├── tailored_resume.tex
│   │   └── tailored_resume.pdf
│   └── ... (each operation gets a unique subdirectory)
├── templates/
│   └── resume_template.tex.j2
├── src/
│   ├── core/
│   │   ├── architecture.md          # Core subsystem design docs
│   │   ├── main.py                  # Application entry point
│   │   ├── config.py                # Configuration management
│   │   └── exceptions.py            # Custom exception classes
│   ├── parsing/
│   │   ├── architecture.md          # PDF parsing subsystem design
│   │   ├── pdf_parser.py            # PDF text extraction + basic processing
│   │   └── section_parser.py        # Resume section identification (optional)
│   ├── keywords/
│   │   ├── architecture.md          # Keyword extraction subsystem design
│   │   ├── extractor.py             # KeyBERT implementation
│   │   └── matcher.py               # Keyword matching logic (optional)
│   ├── llm/
│   │   ├── architecture.md          # LLM integration subsystem design
│   │   ├── client.py                # OpenAI client + prompt building
│   │   └── tailor.py                # Resume tailoring orchestrator (optional)
│   ├── generation/
│   │   ├── architecture.md          # Output generation subsystem design
│   │   ├── latex_generator.py       # Jinja2 template rendering
│   │   ├── pdf_compiler.py          # LaTeX to PDF compilation
│   │   └── output_manager.py        # File output coordination (optional)
│   └── utils/
│       ├── architecture.md          # Shared utilities subsystem design
│       ├── file_utils.py            # File I/O operations
│       ├── json_utils.py            # JSON handling utilities (optional)
│       └── validation.py            # Input validation (optional)
├── requirements.txt
└── README.md
```

---

## Technology Stack (Beginner-Friendly)

- **Package Management:** `uv`  
  - Fast Python package installer and dependency resolver (replaces pip for faster installs).
- **PDF Parsing:** `pdfplumber`  
  - Extracts text from PDF files for both resumes and job descriptions.
- **Keyword Extraction:** `KeyBERT`  
  - Generates a ranked list of keywords/phrases from job description text.
- **LLM Integration:** `openai` Python SDK  
  - Sends prompts to an LLM to rewrite/enhance resume sections.
- **Templating:** `Jinja2`  
  - Fills a LaTeX template with the tailored resume data.
- **LaTeX Compilation:** `latexmk` (via Python subprocess)  
  - Converts `.tex` files into PDF.

---

## Processing Pipeline

1. **File Intake**
   - Place a resume and job description (PDF format) in the `input/` directory.
   - Each run processes all file pairs in this folder.

2. **Create a Unique Output Directory**
   - For each resume + JD pair, create a timestamped subdirectory in `output/` (e.g., `job_20250729_174000`).

3. **Parsing PDF Files**
   - Use `pdfplumber` to extract raw text from each PDF.
   - Split text into logical sections (contact info, experience, education, skills, etc.) using string or regex matching.
   - Save:
     - `parsed_resume.json`: Structured data for resume
     - `parsed_jobdesc.json`: Structured data for job description

4. **Keyword Extraction from Job Description**
   - Use `KeyBERT` to extract top keywords/keyphrases from the job description text.
   - Save:
     - `extracted_keywords.json`: List of keywords/phrases

5. **Resume-Job Matching and Section Tailoring**
   - For each resume section, create a prompt incorporating relevant extracted keywords.
   - Use the `openai` SDK to send each section + prompt to the LLM.
   - Collect enhanced/tailored resume sections.
   - Save:
     - `tailored_resume.json`: Tailored sections with mapping to original

6. **LaTeX Resume Generation**
   - Use `Jinja2` to fill the LaTeX template with tailored resume data.
   - Save:
     - `tailored_resume.tex`

7. **Compile LaTeX to PDF**
   - Use `latexmk` via Python’s `subprocess` to compile `.tex` to `.pdf`.
   - Save:
     - `tailored_resume.pdf`

---

## Example Python Snippet for Output Directory

```python
from pathlib import Path
import json
import time

# Create a unique output dir for this operation
timestamp = time.strftime("%Y%m%d_%H%M%S")
operation_dir = Path(f"./output/job_{timestamp}")
operation_dir.mkdir(parents=True, exist_ok=True)

# Save parsed JD
with open(operation_dir / "parsed_jobdesc.json", "w") as f:
    json.dump(parsed_jd, f, indent=2)

# Save other JSON step results in the same way
# Save tailored_resume.tex and .pdf in the same dir
```

---

## Process Sequence

```plaintext
1. User places resume and JD in ./input
2. User runs: `uv pip install -r requirements.txt && uv run python src/main.py`
3. Script:
    a. Parses all input files  
    b. Extracts and matches keywords  
    c. Sends sections to LLM for tailoring  
    d. Fills LaTeX template  
    e. Compiles to PDF  
    f. Outputs `.tex` and `.pdf` to `./output`
```

**Prerequisites:**
- Install UV: `curl -LsSf https://astral.sh/uv/install.sh | sh` or `brew install uv`
- Ensure LaTeX is installed for PDF compilation: `brew install --cask mactex` (macOS)

---