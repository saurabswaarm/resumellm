#!/bin/bash

# Script to find and delete all BUILD files

echo "Searching for BUILD files..."

# Find all BUILD files in the project
BUILD_FILES=$(find . -type f -name "BUILD" ! -path "./.*")

if [ -z "$BUILD_FILES" ]; then
    echo "No BUILD files found."
else
    echo "Found BUILD files:"
    echo "$BUILD_FILES"
    
    # Ask for confirmation before deleting
    echo ""
    read -p "Do you want to delete these files? (y/N): " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Deleting BUILD files..."
        echo "$BUILD_FILES" | xargs rm
        echo "BUILD files deleted successfully."
    else
        echo "Operation cancelled. No files were deleted."
    fi
fi
