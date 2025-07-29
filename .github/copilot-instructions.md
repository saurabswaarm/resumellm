# Project Overview

This project is a **Resume Tailoring & LaTeX Generation App** that:

- Processes resume and job description files from the input directory
- Uses LLM to tailor resumes to job descriptions
- Generates LaTeX and PDF output files in the output directory

---

## General Guidelines

- Use Python 3.8+ syntax and features
- Avoid using any other Package Manager except `UV`
- run scripts usin `uv run` command instead of `python`
- Use Pydantic V3 validators
- Include types for everything
- Format code according to PEP 8 standards
- Prefer explicit over implicit code
- All intermediate jsons are to be store in the output directory under JOB_current_date_time

---

## Pydantic Requirements

- Use Pydantic models for all data structures and configuration
- Validate input data with appropriate field types and validators
- Implement proper error handling for validation failures
- Use `BaseSettings` for configuration management

---

## Logging Requirements

- Include descriptive print statements at key points in the code
- Log the start and end of functions
- Print input parameters and return values where appropriate
- Use formatted strings for readable log messages

---

## Code Organization

- Follow the module structure defined in the architecture
- Maintain separation of concerns between parsing, keyword extraction, LLM integration, and output generation
- Place shared utilities in the `utils` module

---

## Technology Stack

- **PDF parsing:** `pdfplumber`
- **Keyword extraction:** `KeyBERT`
- **LLM integration:** `openai` Python SDK
- **Templating:** `Jinja2`
- **LaTeX compilation:** via Python `subprocess`
