#!/bin/bash

# Build script for LaTeX resume
# This script compiles the resume.tex file to a PDF

echo "Building LaTeX resume..."

# Check if pdflatex is available
if ! command -v pdflatex &> /dev/null; then
    echo "Error: pdflatex not found. Please ensure LaTeX is properly installed."
    echo "You can install MacTeX using: brew install --cask mactex"
    exit 1
fi

# Compile the LaTeX document
echo "Compiling resume_modular.tex..."
pdflatex -interaction=nonstopmode resume_modular.tex

# Create a copy with the standard name for compatibility
cp resume_modular.pdf resume.pdf

# Clean up auxiliary files (optional)
echo "Cleaning up auxiliary files..."
rm -f *.aux *.log *.out *.fdb_latexmk *.fls *.synctex.gz

# Check if PDF was created successfully
if [ -f "resume.pdf" ]; then
    echo "Success! Resume compiled to resume.pdf"
    echo "Opening PDF..."
    open resume.pdf
else
    echo "Error: Failed to compile resume.pdf"
    exit 1
fi
