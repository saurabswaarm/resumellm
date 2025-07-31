# Modular LaTeX Resume

This LaTeX resume is organized in a modular structure for better maintainability and flexibility.

## Structure

- `resume_modular.tex`: The main file that includes all sections
- `sections/`: Directory containing all modular components:
  - `preamble.tex`: Document class, packages, and settings
  - `commands.tex`: Custom LaTeX commands for resume formatting
  - `header.tex`: Name and contact information
  - `summary.tex`: Professional summary section
  - `skills.tex`: Technical skills section
  - `experience.tex`: Work experience section
  - `additional_experience.tex`: Additional work experience section
  - `education.tex`: Education section
  - `competencies.tex`: Core competencies section

## Building the Resume

You can build the resume using:

1. The Makefile: `make all`
2. The build script: `./build_resume.sh`
3. The watch script: `uv run watch_resume.py` (monitors for changes and rebuilds)

## Modifying the Resume

To update the resume, simply edit the relevant section file in the `sections/` directory.
The watch script will automatically detect changes and rebuild the PDF.

## Compatibility

For backward compatibility, the build process creates both `resume_modular.pdf` and `resume.pdf`.
