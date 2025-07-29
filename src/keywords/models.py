#!/usr/bin/env python3
"""
Pydantic models for the keywords extraction and matching subsystem.
"""
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field, validator

class KeywordExtractorConfig(BaseModel):
    """Configuration for the KeywordExtractor."""
    model_name: str = Field(default="distilbert-base-nli-mean-tokens", 
                           description="Name of the sentence-transformer model to use")
    top_n: int = Field(default=20, description="Number of top keywords to extract", ge=1)
    min_ngram: int = Field(default=1, description="Minimum ngram size", ge=1)
    max_ngram: int = Field(default=3, description="Maximum ngram size", ge=1)
    stop_words: Optional[List[str]] = Field(default=None, description="Custom stop words list")
    output_dir: str = Field(default="output", description="Directory to store output files")
    
    @validator('max_ngram')
    def validate_max_ngram(cls, v, values):
        """Validate that max_ngram is >= min_ngram."""
        if 'min_ngram' in values and v < values['min_ngram']:
            raise ValueError(f"max_ngram ({v}) must be >= min_ngram ({values['min_ngram']})")
        return v

class Keyword(BaseModel):
    """Model for an extracted keyword with its score and rank."""
    keyword: str = Field(..., description="Extracted keyword or keyphrase")
    score: float = Field(..., description="Relevance score of the keyword")
    rank: int = Field(..., description="Rank of the keyword by score")

class KeywordExtractionResult(BaseModel):
    """Model for the overall keyword extraction result."""
    keywords: List[Keyword] = Field(..., description="List of extracted keywords")
    job_id: str = Field(..., description="Job identifier")
    timestamp: str = Field(..., description="Timestamp of the extraction")

class KeywordMatcherConfig(BaseModel):
    """Configuration for the KeywordMatcher."""
    model_name: str = Field(default="all-MiniLM-L6-v2", 
                           description="Name of the sentence-transformer model to use")
    similarity_threshold: float = Field(default=0.6, description="Threshold for keyword similarity", ge=0, le=1)
    output_dir: str = Field(default="output", description="Directory to store output files")

class KeywordMatch(BaseModel):
    """Model for a keyword match between resume and job description."""
    job_keyword: str = Field(..., description="Keyword from the job description")
    resume_text: Optional[str] = Field(None, description="Matching text from the resume, if found")
    similarity_score: float = Field(..., description="Similarity score between job keyword and resume text")
    is_present: bool = Field(..., description="Whether the keyword is present in the resume")
    
class KeywordMatchResult(BaseModel):
    """Model for the overall keyword matching result."""
    job_id: str = Field(..., description="Job identifier")
    resume_id: str = Field(..., description="Resume identifier")
    matches: List[KeywordMatch] = Field(..., description="List of keyword matches")
    match_percentage: float = Field(..., description="Percentage of keywords matched")
    missing_keywords: List[str] = Field(..., description="Keywords not found in the resume")
    timestamp: str = Field(..., description="Timestamp of the analysis")
