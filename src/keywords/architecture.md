# Keyword Extraction Subsystem Architecture

## Overview
The keywords subsystem extracts relevant keywords and phrases from job descriptions using KeyBERT and provides matching capabilities.

## Mandatory Requirements
- All intermediate data must be stored in JSON format in the `output/` directory.
- Refer to the root `architecture.md` file for the overall architecture of the system and how to handle the output job directory structure.

## Components

### extractor.py
- **Purpose**: KeyBERT implementation for keyword extraction
- **Responsibilities**:
  - Initialize KeyBERT model
  - Extract top keywords/phrases from job description text
  - Rank keywords by relevance and importance
  - Filter and clean extracted keywords

### matcher.py (Optional)
- **Purpose**: Keyword matching logic
- **Responsibilities**:
  - Match job keywords with resume content
  - Calculate relevance scores
  - Identify missing keywords in resume
  - Provide keyword optimization suggestions

## Dependencies
- KeyBERT: Keyword extraction using BERT embeddings
- sentence-transformers: Underlying embedding model
- scikit-learn: Additional text processing utilities

## Interface
- Extract keywords from job description text
- Provide ranked list of relevant keywords
- Support keyword matching and analysis

## Data Flow
```
Job Description Text → KeyBERT Processing → Ranked Keywords → JSON Output
Resume Text → Keyword Matching → Relevance Scores → Recommendations
``` 
