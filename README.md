# Resume Tailoring & LaTeX Generation App (Monorepo)

A Python/JavaScript monorepo containing:

- **Brain**: Resume tailoring core that processes resumes and job descriptions using an LLM
- **Backend**: FastAPI service for API-based access to the tailoring functionality
- **Frontend**: React-based user interface for resume uploading and tailoring

> **Note**: This project now uses UV exclusively for dependency management. See `uv_setup_guide.md` for details.

## Features

- **PDF Parsing**: Extract text from resume and job description PDFs
- **Keyword Extraction**: Use KeyBERT to identify relevant keywords from job descriptions
- **AI-Powered Tailoring**: Leverage OpenAI's API to enhance resume content
- **LaTeX Generation**: Generate professional PDFs using LaTeX templates
- **Organized Output**: Timestamped directories for each processing run
- **Monorepo Management**: Managed with Pants build system for better dependency control

## Prerequisites

- **UV Package Manager**: `curl -LsSf https://astral.sh/uv/install.sh | sh` or `brew install uv`
- **LaTeX Distribution**: `brew install --cask mactex` (macOS)
- **OpenAI API Key**: Set in environment variables

> **Note**: Pants is no longer required for this project. All dependency management is handled by UV.

## Quick Start

1. **Set Up Environment**
   ```bash
   # Setup virtual environment and install dependencies
   ./setup_venv.sh
   
   # Activate the virtual environment
   source .venv/bin/activate
   ```

2. **Set Environment Variables**
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

3. **Add Input Files**
   - Place resume PDF in `input/` directory
   - Place job description PDF in `input/` directory

4. **Run using Makefile**
   ```bash
   # Show available commands
   make help
   
   # Run the backend API
   make run-backend
   
   # In another terminal, run the frontend
   make run-frontend
   
   # Run tests
   make test
   ```

5. **Manual Run Options**
   ```bash
   # Run the backend API directly
   cd backend/src && python app.py
   
   # Run the React frontend
   cd frontend/src && npm install && npm start
   ```

6. **Check Output**
   - Results will be in `output/job_YYYYMMDD_HHMMSS/`
   - Includes JSON data, LaTeX source, and final PDF

## Directory Structure

```
├── brain/                    # Core resume tailoring functionality
│   ├── src/                  # Source code for the brain module
│   │   ├── core/            # Application core (main, config, exceptions)
│   │   ├── parsing/         # PDF parsing and text extraction
│   │   ├── keywords/        # Keyword extraction using KeyBERT
│   │   ├── llm/             # OpenAI integration and prompting
│   │   ├── generation/      # LaTeX rendering and PDF compilation
│   │   └── utils/           # Shared utilities and helpers
│   └── tests/               # Tests for the brain module
├── backend/                  # FastAPI backend service
│   ├── src/                 # Source code for the backend API
│   │   └── app.py          # Main FastAPI application
│   └── tests/               # Tests for the backend module
├── frontend/                 # React frontend application
│   └── src/                 # Source code for the React frontend
├── input/                    # Input PDFs (resume + job description)
├── output/                   # Generated outputs (timestamped directories)
├── templates/                # LaTeX templates
├── latex/                    # LaTeX templates and processing scripts
├── requirements.lock         # Locked Python dependencies
├── uv_setup_guide.md         # UV-only setup guide
└── README.md                 # This file
```

## Technology Stack

- **UV**: Fast Python package management and dependency resolution
- **pdfplumber**: PDF text extraction
- **KeyBERT**: Keyword extraction from job descriptions
- **OpenAI SDK**: LLM integration for content enhancement
- **Jinja2**: LaTeX template rendering
- **latexmk**: PDF compilation from LaTeX
- **FastAPI**: Backend API framework
- **React**: Frontend UI library

## Output Files

Each run creates a timestamped directory containing:
- `parsed_resume.json`: Structured resume data
- `parsed_jobdesc.json`: Structured job description data
- `extracted_keywords.json`: Relevant keywords from job posting
- `tailored_resume.json`: AI-enhanced resume content
- `tailored_resume.tex`: LaTeX source file
- `tailored_resume.pdf`: Final PDF output

## Development

This is a monorepo containing multiple modules. For detailed subsystem documentation, see the `architecture.md` files in each module's source directory.

## Makefile Commands

The project includes a Makefile to simplify common development tasks:

```bash
# Setup development environment
make setup

# Install dependencies
make install-deps

# Run backend service
make run-backend

# Run frontend development server
make run-frontend

# Run all tests
make test

# Clean build artifacts
make clean

# Show all available commands
make help
```

## Testing and Debug Points

- **Unit Tests**: Run with `make test` or directly with `pytest brain/tests` and `pytest backend/tests`
- **IDE Support**:
  - Set up VS Code by selecting the Python interpreter in the virtual environment
  - Use `Ctrl+Shift+P` and select "Python: Select Interpreter", then choose the `.venv/bin/python` interpreter
  - Debug configurations are available in `.vscode/launch.json`

## License

MIT License - see LICENSE file for details.
