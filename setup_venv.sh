#!/bin/bash
# Script to set up a virtual environment for IDE integration

# Create a virtual environment using UV
uv venv

echo "Virtual environment created. Installing dependencies with UV..."

# Install dependencies using UV (faster than pip)
uv pip install -r requirements.lock

echo "Dependencies installed with UV."
echo "Activate it with: source .venv/bin/activate"
