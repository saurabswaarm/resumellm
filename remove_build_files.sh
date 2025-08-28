#!/bin/bash

# Script to automatically find and delete all BUILD files

echo "Searching for and removing BUILD files..."

# Find and delete all BUILD files in the project
find . -type f -name "BUILD" -delete

echo "All BUILD files have been removed."
