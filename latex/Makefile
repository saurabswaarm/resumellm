# Makefile for LaTeX Resume

# Default target
.PHONY: all clean view help

# Variables
MAIN = resume_modular
PDF = $(MAIN).pdf
TEX = $(MAIN).tex
SECTIONS = $(wildcard sections/*.tex)

# Default target - build the resume
all: $(PDF)

# Build the PDF from LaTeX source and section files
$(PDF): $(TEX) $(SECTIONS)
	@echo "Compiling LaTeX resume..."
	pdflatex -interaction=nonstopmode $(TEX)
	@echo "Creating standard name copy..."
	@cp $(PDF) resume.pdf
	@echo "Cleaning up auxiliary files..."
	@rm -f *.aux *.log *.out *.fdb_latexmk *.fls *.synctex.gz
	@echo "Resume compiled successfully to $(PDF) and resume.pdf"

# Clean all generated files
clean:
	@echo "Cleaning up all generated files..."
	@rm -f *.aux *.log *.out *.fdb_latexmk *.fls *.synctex.gz $(PDF)
	@echo "Clean complete."

# View the PDF (macOS)
view: $(PDF)
	@echo "Opening PDF..."
	open $(PDF)

# Build and view
build-view: all view

# Help target
help:
	@echo "Available targets:"
	@echo "  all        - Build the resume PDF (default)"
	@echo "  clean      - Remove all generated files"
	@echo "  view       - Open the PDF in default viewer"
	@echo "  build-view - Build and then view the PDF"
	@echo "  help       - Show this help message"
