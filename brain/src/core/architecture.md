# Core Subsystem Architecture

## Overview
The core subsystem handles application entry point, configuration management, and custom exception handling for the Resume Tailoring application.

## Components

### main.py
- **Purpose**: Application entry point and orchestration
- **Responsibilities**:
  - Parse command-line arguments
  - Initialize configuration
  - Coordinate the processing pipeline
  - Handle high-level error management

### config.py
- **Purpose**: Configuration management
- **Responsibilities**:
  - Load environment variables
  - Manage API keys and settings
  - Provide configuration validation
  - Handle default values

### exceptions.py
- **Purpose**: Custom exception classes
- **Responsibilities**:
  - Define application-specific exceptions
  - Provide meaningful error messages
  - Enable structured error handling

## Dependencies
- Standard library modules (pathlib, argparse, logging)
- Configuration libraries (python-dotenv)

## Interface
- Exposes main entry point for application execution
- Provides configuration access to all other subsystems
- Defines exception hierarchy for error handling
