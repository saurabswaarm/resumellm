# UV-Only Setup Guide

This guide explains how to use UV exclusively for managing your ResumeLLM project without Pants.

## Why UV-Only?

- Faster dependency installation and management
- Simpler setup without complex build tools
- Direct compatibility with standard Python workflows
- Lock file ensures reproducible builds

## Project Structure

The project maintains its monorepo structure but uses UV for all dependency management:

```
├── brain/                    # Core resume tailoring functionality
│   ├── src/                  # Source code for the brain module
│   └── tests/                # Tests for the brain module
├── backend/                  # FastAPI backend service
│   ├── src/                  # Source code for the backend API
│   └── tests/                # Tests for the backend module
├── frontend/                 # React frontend application
├── input/                    # Input PDFs (resume + job description)
├── output/                   # Generated outputs (timestamped directories)
├── templates/                # LaTeX templates
├── latex/                    # LaTeX templates and processing scripts
├── requirements.lock         # Locked Python dependencies
├── uv_setup_guide.md         # This file
└── README.md                 # Project documentation
```

## Key Commands

### Setting up the environment

```bash
# Create a virtual environment using UV
uv venv

# Activate the virtual environment
source .venv/bin/activate  # On Unix or MacOS
# or
.venv\Scripts\activate     # On Windows

# Install dependencies using UV
uv pip install -r requirements.lock
```

### Running the project

```bash
# Run backend service
make run-backend

# Run frontend development server
make run-frontend

# Run tests
make test

# Or run tests directly with UV
uv run pytest brain/tests
uv run pytest backend/tests
```

### Adding new dependencies

```bash
# Add a new dependency
uv pip install new-package

# Update the lock file
uv pip compile requirements.txt -o requirements.lock
```

## Benefits of UV-Only Approach

1. **Speed**: UV is significantly faster than traditional package managers
2. **Simplicity**: No complex build system configuration
3. **Reliability**: Lock files ensure consistent environments
4. **Compatibility**: Works with standard Python tooling
5. **Monorepo Support**: UV can handle complex dependency graphs

## Migration from Pants

All Pants-specific files have been removed or updated:
- Removed `3rdparty/python/BUILD` (Pants-specific dependency definitions)
- Updated `setup_venv.sh` to use UV commands
- Updated `Makefile` to use UV for running tests
- Consolidated requirements into `requirements.lock`

The project now uses standard Python practices with UV for performance.
