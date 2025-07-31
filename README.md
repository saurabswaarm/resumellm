# Resume Tailoring & LaTeX Generation App

A Python-only, local, headless tool that reads resume and job description files from `input/`, tailors the resume to a job using an LLM, and outputs LaTeX and PDF files in `output/`.

## Features

- **PDF Parsing**: Extract text from resume and job description PDFs
- **Keyword Extraction**: Use KeyBERT to identify relevant keywords from job descriptions
- **AI-Powered Tailoring**: Leverage OpenAI's API to enhance resume content
- **LaTeX Generation**: Generate professional PDFs using LaTeX templates
- **Organized Output**: Timestamped directories for each processing run

## Prerequisites

- **UV Package Manager**: `curl -LsSf https://astral.sh/uv/install.sh | sh` or `brew install uv`
- **LaTeX Distribution**: `brew install --cask mactex` (macOS)
- **OpenAI API Key**: Set in environment variables

## Quick Start

1. **Install Dependencies**
   ```bash
   uv pip install -r requirements.txt
   ```

2. **Set Environment Variables**
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

3. **Add Input Files**
   - Place resume PDF in `input/` directory
   - Place job description PDF in `input/` directory

4. **Run the Application**
   ```bash
   uv run python src/main.py
   ```

5. **Check Output**
   - Results will be in `output/job_YYYYMMDD_HHMMSS/`
   - Includes JSON data, LaTeX source, and final PDF

## Directory Structure

```
├── input/                    # Input PDFs (resume + job description)
├── output/                   # Generated outputs (timestamped directories)
├── templates/                # LaTeX templates
├── src/                      # Source code
│   ├── core/                 # Application core (main, config, exceptions)
│   ├── parsing/              # PDF parsing and text extraction
│   ├── keywords/             # Keyword extraction using KeyBERT
│   ├── llm/                  # OpenAI integration and prompting
│   ├── generation/           # LaTeX rendering and PDF compilation
│   └── utils/                # Shared utilities and helpers
├── requirements.txt          # Python dependencies
└── README.md                 # This file
```

## Technology Stack

- **UV**: Fast Python package management
- **pdfplumber**: PDF text extraction
- **KeyBERT**: Keyword extraction from job descriptions
- **OpenAI SDK**: LLM integration for content enhancement
- **Jinja2**: LaTeX template rendering
- **latexmk**: PDF compilation from LaTeX

## Output Files

Each run creates a timestamped directory containing:
- `parsed_resume.json`: Structured resume data
- `parsed_jobdesc.json`: Structured job description data
- `extracted_keywords.json`: Relevant keywords from job posting
- `tailored_resume.json`: AI-enhanced resume content
- `tailored_resume.tex`: LaTeX source file
- `tailored_resume.pdf`: Final PDF output

## Development

For detailed subsystem documentation, see the `architecture.md` files in each source directory.


## Testing and Debug Points
- **Unit Tests**: Run with `uv pytest`
- **Virtual Environment**: Activate the virtual environment with `source .venv/bin/activate`
- **IDE Support**:
   -  Refer to Launch configurations in `.vscode/launch.json`.
   -  Select the Python Interpreter by typing `Ctrl+Shift+P` and selecting "Python: Select Interpreter".

## License

MIT License - see LICENSE file for details.
