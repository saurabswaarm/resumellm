#!/bin/bash
# Script to set up a virtual environment for IDE integration

# Create a virtual environment
python -m venv .venv

# Activate it
source .venv/bin/activate

# Install dependencies from the requirements file
pip install -r python-default.requirements.txt

echo "Virtual environment created and dependencies installed."
echo "Activate it with: source .venv/bin/activate"
