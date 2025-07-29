#!/usr/bin/env python3
"""
Module for extracting keywords from job descriptions using KeyBERT.
"""
from typing import List, Dict, Any, Tuple, Optional
import os
import json
from datetime import datetime
from pydantic import BaseModel, Field, validator
import logging
from keybert import KeyBERT

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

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

class KeywordExtractor:
    """
    Class for extracting keywords from job descriptions using KeyBERT.
    """
    def __init__(self, config: Optional[KeywordExtractorConfig] = None):
        """
        Initialize the KeywordExtractor.
        
        Args:
            config: Configuration for the extractor. If None, default config is used.
        """
        logger.info("Initializing KeywordExtractor")
        self.config = config or KeywordExtractorConfig()
        logger.info(f"Using model: {self.config.model_name}")
        
        # Initialize KeyBERT model
        try:
            self.model = KeyBERT(model=self.config.model_name)
            logger.info("KeyBERT model initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize KeyBERT model: {e}")
            raise

    def extract_keywords(self, text: str, job_id: str) -> List[Dict[str, Any]]:
        """
        Extract keywords from the given text.
        
        Args:
            text: The job description text
            job_id: Identifier for the job
            
        Returns:
            List of dictionaries with keywords and their scores
        """
        logger.info(f"Extracting keywords for job_id: {job_id}")
        logger.info(f"Processing text of length: {len(text)}")
        
        # Extract keywords using KeyBERT
        try:
            extract_keywords_kwargs = {
                "keyphrase_ngram_range": (self.config.min_ngram, self.config.max_ngram),
                "top_n": self.config.top_n
            }
            if self.config.stop_words is not None:
                extract_keywords_kwargs["stop_words"] = self.config.stop_words

            keywords = self.model.extract_keywords(
                text,
                **extract_keywords_kwargs
            )
            logger.info(f"Extracted {len(keywords)} keywords")
        except Exception as e:
            logger.error(f"Failed to extract keywords: {e}")
            raise
        
        # Convert to list of dictionaries with additional metadata
        result = [
            {
                "keyword": keyword,
                "score": score,
                "rank": idx + 1
            }
            for idx, (keyword, score) in enumerate(keywords)
        ]
        
        # Save results to JSON
        self._save_to_json(result, job_id)
        
        return result
    
    def _save_to_json(self, keywords: List[Dict[str, Any]], job_id: str) -> None:
        """
        Save extracted keywords to a JSON file.
        
        Args:
            keywords: List of dictionaries with keywords and their scores
            job_id: Identifier for the job
        """
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_dir = os.path.join(self.config.output_dir, f"JOB_{job_id}_{timestamp}")
        
        # Create output directory if it doesn't exist
        os.makedirs(output_dir, exist_ok=True)
        
        # Save keywords to JSON file
        output_file = os.path.join(output_dir, "keywords.json")
        try:
            with open(output_file, 'w') as f:
                json.dump({"keywords": keywords, "job_id": job_id, "timestamp": timestamp}, 
                         f, indent=2)
            logger.info(f"Saved keywords to {output_file}")
        except Exception as e:
            logger.error(f"Failed to save keywords to JSON: {e}")
            raise
