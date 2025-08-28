# ResumeLLM Monorepo Manual

This manual provides an overview of the monorepo structure, configuration files, and commands to run the various applications within the ResumeLLM project.

## Table of Contents

- [Monorepo Structure](#monorepo-structure)
- [Configuration Files](#configuration-files)
  - [pants.toml](#pantstoml)
  - [requirements.txt & python-default.requirements.txt](#requirements)
  - [pyproject.toml](#pyprojecttoml)
- [The 3rdparty Directory](#the-3rdparty-directory)
- [BUILD Files](#build-files)
- [Pants Build System Fundamentals](#pants-build-system-fundamentals)
- [Running Applications](#running-applications)
- [Development Workflow](#development-workflow)

## Monorepo Structure

The ResumeLLM project is organized as a monorepo with the following structure:

```
ResumeLLM/
├── brain/                    # Core resume tailoring functionality
│   ├── src/                  # Source code for the brain module
│   │   ├── core/             # Application core code
│   │   ├── parsing/          # PDF parsing and text extraction
│   │   ├── keywords/         # Keyword extraction using KeyBERT
│   │   ├── llm/              # OpenAI integration and prompting
│   │   ├── generation/       # LaTeX rendering and PDF compilation
│   │   └── utils/            # Shared utilities and helpers
│   └── tests/                # Tests for the brain module
├── backend/                  # FastAPI backend service
│   ├── src/                  # Source code for the backend API
│   │   └── app.py            # Main FastAPI application
│   └── tests/                # Tests for the backend module
├── frontend/                 # React frontend application
│   └── src/                  # Source code for the React frontend
├── 3rdparty/                 # External dependencies
│   └── python/               # Python external dependencies
├── input/                    # Input PDFs (resume + job description)
├── output/                   # Generated outputs (timestamped directories)
├── templates/                # LaTeX templates
├── latex/                    # LaTeX templates and processing scripts
├── pants                     # Pants build system executable
├── pants.toml                # Pants configuration
├── python-default.requirements.txt # Python dependencies for Pants/UV
├── requirements.txt          # Standard Python dependencies
├── setup_venv.sh             # Script to set up virtual environment
└── Makefile                  # Common development commands
```

## Configuration Files

### pants.toml

The `pants.toml` file is the main configuration file for the Pants build system. It defines the project's build settings, plugins, and backend configurations.

Key sections in our pants.toml:

```toml
[GLOBAL]
pants_version = "2.18.0"

backend_packages = [
    "pants.backend.python",
    "pants.backend.python.lint.black",
    "pants.backend.python.lint.flake8",
    "pants.backend.python.lint.isort",
    "pants.backend.python.typecheck.mypy",
    "pants.backend.javascript",
    "pants.backend.javascript.lint.eslint",
    "pants.backend.experimental.python.packaging.pyoxidizer"
]

# Define source roots for module organization
[source]
root_patterns = [
    "brain/src",
    "backend/src",
    "frontend/src"
]

# Python interpreter constraints
[python]
interpreter_constraints = [">=3.8"]
enable_resolves = true
default_resolve = "python-default"

# Python dependency resolution using UV
[python.resolves]
python-default = "python-default.lock"

[python-repos]
repos = [
    "https://pypi.org/simple/"
]

# UV integration 
[python.resolves.python-default.uv]
pip_use_wheel = true
allow_hash_mismatch = true
```

The `pants.toml` file configures:
- The Pants version to use (2.18.0)
- Python and JavaScript backends for building these languages
- Linting tools (black, flake8, isort, mypy, eslint)
- Source roots for module organization
- Python interpreter constraints (>=3.8)
- Integration with UV for dependency management

### Requirements

We have two requirements files:

1. **requirements.txt**: Standard Python requirements file used for direct pip installations and documenting dependencies.

2. **python-default.requirements.txt**: Used specifically by Pants and UV for dependency resolution and lockfile generation.

Both files contain similar entries, but `python-default.requirements.txt` is specifically formatted for Pants/UV integration:

```
pdfplumber
keybert
sentence-transformers
torch
jinja2
openai
scikit-learn
pydantic
numpy
watchdog
pytest
fastapi
uvicorn
httpx
```

### pyproject.toml

The `pyproject.toml` file provides configuration for Python packaging tools like pip, setuptools, and build. It includes settings for dev dependencies, build system requirements, and project metadata.

## The 3rdparty Directory

The `3rdparty/` directory is a common pattern in monorepos that centralizes the definition of external dependencies. This approach has several benefits:

1. **Centralized dependency management**: All external dependencies are defined in one place
2. **Version conflict resolution**: Easier to spot and resolve version conflicts
3. **Dependency visibility**: Clear separation between internal and external code

In our project, the `3rdparty/python/BUILD` file defines all Python dependencies using `python_requirement` targets:

```python
# FastAPI and web server dependencies
python_requirement(
    name="fastapi",
    requirements=["fastapi>=0.95.0"],
)

python_requirement(
    name="uvicorn",
    requirements=["uvicorn>=0.22.0"],
)

# ML and NLP libraries
python_requirement(
    name="torch",
    requirements=["torch>=2.0.0"],
)

python_requirement(
    name="keybert",
    requirements=["keybert"],
)
```

These dependencies can then be referenced in other BUILD files using the format `3rdparty/python:<name>`.

## BUILD Files

BUILD files are used by the Pants build system to define targets and dependencies. Each module and subdirectory can have a BUILD file that defines what can be built from that directory.

Examples:

**backend/src/BUILD**:
```python
python_sources(
    name="lib",
    dependencies=[
        "3rdparty/python:fastapi",
        "3rdparty/python:uvicorn",
        "3rdparty/python:pydantic",
    ],
)

python_distribution(
    name="dist",
    dependencies=[":lib"],
    provides=setup_py(
        name="resume_backend",
        version="0.1.0",
        description="Resume Backend API",
        author="Resume Builder Team",
    ),
)

pex_binary(
    name="app",
    entry_point="app.py",
    dependencies=[":lib"],
)
```

**frontend/src/BUILD**:
```python
javascript_sources(
    name="sources",
    dependencies=[":node_modules"],
)

node_module(
    name="node_modules",
    package_json="package.json",
)

npm_command(
    name="build",
    cmd="build",
    dependencies=[":node_modules"],
)
```

## Pants Build System Fundamentals

[Pants](https://www.pantsbuild.org/) is an open-source build system designed for monorepos. It allows you to define and build multiple projects within a single repository.

### Key Concepts

1. **Targets**: Buildable units of code (like libraries, binaries, or tests)
2. **Dependencies**: Relationships between targets
3. **Goals**: Actions to perform on targets (like `build`, `run`, or `test`)

### How Pants Works

1. **Discovery**: Pants discovers targets by reading BUILD files
2. **Dependency Graph**: It builds a graph of dependencies between targets
3. **Execution**: It executes goals on targets in the correct order based on dependencies
4. **Caching**: Results are cached to speed up future builds

### The Pants Process

When you run a Pants command:

1. Pants parses the command-line arguments to determine goals and targets
2. It reads the configuration from pants.toml
3. It discovers all relevant targets by traversing BUILD files
4. It constructs a graph of dependencies
5. It executes the requested goal(s) on the specified target(s)
6. Results are cached for future use

### Pants Backends

Pants uses "backends" to add support for different languages and tools:

- `pants.backend.python`: Support for Python projects
- `pants.backend.javascript`: Support for JavaScript/Node.js
- `pants.backend.python.lint.*`: Linting tools for Python
- And others...

Each backend adds specific functionality, including target types and goals.

## Running Applications

### Using the Makefile

We've created a Makefile for common development tasks:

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
```

### Manual Commands

#### Running the Backend API

```bash
# Activate the virtual environment
source .venv/bin/activate

# Run the backend API
cd backend/src && python app.py
```

The API will be available at http://localhost:8000

#### Running the Frontend

```bash
# Install dependencies
cd frontend/src && npm install

# Start the development server
npm start
```

The frontend will be available at http://localhost:3000

#### Running the Brain Module

```bash
# Activate the virtual environment
source .venv/bin/activate

# Run the brain module
cd brain/src && python main.py
```

### Using Pants Commands

```bash
# Run the backend
./pants run backend/src:app

# Run tests
./pants test ::

# Build a distributable package
./pants package backend/src:dist

# Lint code
./pants lint ::
```

## Development Workflow

1. **Setup**: Run `make setup` to set up the development environment
2. **Development**:
   - Work on the specific module (brain, backend, or frontend)
   - Run tests with `make test` or `pytest <module>/tests`
   - Start services with `make run-backend` and `make run-frontend`
3. **Building**: Use Pants commands to build distributable packages
4. **Deployment**: Deploy the backend API and frontend as needed

For IDE integration, use the provided `.vscode/settings.json` to configure Python paths and interpreter settings.

Remember to activate the virtual environment (`.venv`) before running Python commands directly.
