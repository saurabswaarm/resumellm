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

### models.py
- **Purpose**: Pydantic data models for keyword extraction and matching
- **Models**:
  - `KeywordExtractorConfig`: Configuration settings for the keyword extractor including model name, ngram sizes, and output preferences
  - `Keyword`: Represents a single extracted keyword with its score and rank
  - `KeywordExtractionResult`: Collection of extracted keywords with job identifier and timestamp
  - `KeywordMatcherConfig`: Configuration settings for the keyword matcher including model name and similarity threshold
  - `KeywordMatch`: Represents a match between a job keyword and resume text with similarity score
  - `KeywordMatchResult`: Overall matching results including match percentage and missing keywords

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

## Running the Subsystem
```
uv run src/keywords/test_keywords.py --job-text input/sample_job.txt --resume-text input/sample_resume.txt --job-id python_position --resume-id john_doe 
```