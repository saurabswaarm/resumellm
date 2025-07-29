# LLM Integration Subsystem Architecture

## Overview
The LLM subsystem handles integration with OpenAI's API for resume tailoring and enhancement using extracted job keywords.

## Components

### client.py
- **Purpose**: OpenAI client and prompt building
- **Responsibilities**:
  - Initialize OpenAI client with API credentials
  - Build structured prompts for resume tailoring
  - Handle API rate limiting and error responses
  - Manage conversation context and token limits

### tailor.py (Optional)
- **Purpose**: Resume tailoring orchestrator
- **Responsibilities**:
  - Coordinate tailoring of different resume sections
  - Apply job-specific keywords to resume content
  - Maintain consistency across tailored sections
  - Validate and post-process LLM responses

## Dependencies
- openai: Official OpenAI Python SDK
- JSON handling for structured prompts
- Configuration management for API keys

## Interface
- Tailor resume sections based on job requirements
- Generate enhanced content using extracted keywords
- Provide structured output for template generation

## Data Flow
```
Resume Section + Keywords → Prompt Building → OpenAI API → Enhanced Content → Validation → JSON Output
```

## Prompt Engineering
- System prompts for resume tailoring context
- User prompts with specific section and keyword data
- Response formatting for consistent output structure
