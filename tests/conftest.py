#!/usr/bin/env python3
"""
Configuration file for pytest.
This file is automatically loaded by pytest and can contain shared fixtures
and path configurations.
"""
import os
import sys

# Add the project root directory to Python's module search path
project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, project_root)
