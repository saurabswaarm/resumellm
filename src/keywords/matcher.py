#!/usr/bin/env python3
"""
Module for matching keywords between job descriptions and resumes.
"""
from typing import List, Dict, Any, Tuple, Optional, Set
import os
import json
from datetime import datetime
from pydantic import BaseModel, Field, validator
import logging
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np
from sentence_transformers import SentenceTransformer, util

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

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

class KeywordMatcher:
    """
    Class for matching keywords between job descriptions and resumes.
    """
    def __init__(self, config: Optional[KeywordMatcherConfig] = None):
        """
        Initialize the KeywordMatcher.
        
        Args:
            config: Configuration for the matcher. If None, default config is used.
        """
        logger.info("Initializing KeywordMatcher")
        self.config = config or KeywordMatcherConfig()
        logger.info(f"Using model: {self.config.model_name}")
        
        # Initialize sentence transformer model
        try:
            self.model = SentenceTransformer(self.config.model_name)
            logger.info("Sentence transformer model initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize sentence transformer model: {e}")
            raise

    def match_keywords(self, job_keywords: List[Dict[str, Any]], resume_text: str, 
                      job_id: str, resume_id: str) -> KeywordMatchResult:
        """
        Match keywords from job description with resume content.
        
        Args:
            job_keywords: List of dictionaries with keywords from job description
            resume_text: Text content of the resume
            job_id: Identifier for the job
            resume_id: Identifier for the resume
            
        Returns:
            KeywordMatchResult object with matching results
        """
        logger.info(f"Matching keywords for job_id: {job_id}, resume_id: {resume_id}")
        logger.info(f"Analyzing {len(job_keywords)} keywords against resume of length: {len(resume_text)}")
        
        # Extract just the keyword strings from the job_keywords list
        keywords = [item["keyword"] for item in job_keywords]
        
        # Split resume into paragraphs and sentences for better matching
        resume_segments = self._split_text(resume_text)
        logger.info(f"Split resume into {len(resume_segments)} segments")
        
        # Encode all resume segments and keywords once
        resume_embeddings = self.model.encode(resume_segments, convert_to_tensor=True)
        keyword_embeddings = self.model.encode(keywords, convert_to_tensor=True)
        
        # Match each keyword against the resume
        matches = []
        missing_keywords = []
        
        for i, keyword in enumerate(keywords):
            # Compute cosine similarity between keyword and all resume segments
            similarities = util.pytorch_cos_sim(keyword_embeddings[i], resume_embeddings)[0]
            # Move tensor to CPU before converting to numpy
            similarities_cpu = similarities.cpu()
            best_match_idx = np.argmax(similarities_cpu.numpy())
            best_match_score = similarities[best_match_idx].item()
            
            is_present = best_match_score >= self.config.similarity_threshold
            
            match = KeywordMatch(
                job_keyword=keyword,
                resume_text=resume_segments[best_match_idx] if is_present else None,
                similarity_score=best_match_score,
                is_present=is_present
            )
            
            matches.append(match)
            
            if not is_present:
                missing_keywords.append(keyword)
        
        # Calculate match percentage
        match_percentage = (len(keywords) - len(missing_keywords)) / len(keywords) * 100
        logger.info(f"Match percentage: {match_percentage:.2f}%")
        
        # Create result object
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        result = KeywordMatchResult(
            job_id=job_id,
            resume_id=resume_id,
            matches=matches,
            match_percentage=match_percentage,
            missing_keywords=missing_keywords,
            timestamp=timestamp
        )
        
        # Save results to JSON
        self._save_to_json(result, job_id, resume_id)
        
        return result
    
    def _split_text(self, text: str) -> List[str]:
        """
        Split text into segments for better matching.
        
        Args:
            text: Text to split
            
        Returns:
            List of text segments
        """
        # Split by paragraphs first
        paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
        
        # Split long paragraphs into sentences
        segments = []
        for para in paragraphs:
            if len(para) < 100:  # Short paragraph, keep as is
                segments.append(para)
            else:
                # Rough sentence splitting
                sentences = [s.strip() for s in para.replace('. ', '.\n').split('\n') if s.strip()]
                segments.extend(sentences)
        
        return segments
    
    def _save_to_json(self, result: KeywordMatchResult, job_id: str, resume_id: str) -> None:
        """
        Save matching results to a JSON file.
        
        Args:
            result: KeywordMatchResult object
            job_id: Identifier for the job
            resume_id: Identifier for the resume
        """
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_dir = os.path.join(self.config.output_dir, f"JOB_{job_id}_{timestamp}")
        
        # Create output directory if it doesn't exist
        os.makedirs(output_dir, exist_ok=True)
        
        # Save match results to JSON file
        output_file = os.path.join(output_dir, f"keyword_matches_{resume_id}.json")
        try:
            with open(output_file, 'w') as f:
                json.dump(result.dict(), f, indent=2)
            logger.info(f"Saved keyword matches to {output_file}")
        except Exception as e:
            logger.error(f"Failed to save keyword matches to JSON: {e}")
            raise
