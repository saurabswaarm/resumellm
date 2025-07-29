#!/usr/bin/env python3
"""
Module for extracting keywords from job descriptions using KeyBERT.
"""
from typing import List, Dict, Any, Tuple, Optional
import os
import json
from datetime import datetime
import logging
from keybert import KeyBERT

from .models import KeywordExtractorConfig, Keyword, KeywordExtractionResult

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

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

    def extract_keywords(self, text: str, job_id: str) -> List[Keyword]:
        """
        Extract keywords from the given text.
        
        Args:
            text: The job description text
            job_id: Identifier for the job
            
        Returns:
            List of Keyword objects with keywords and their scores
        """
        logger.info(f"Extracting keywords for job_id: {job_id}")
        logger.info(f"Processing text of length: {len(text)}")
        
        # Extract keywords using KeyBERT
        try:
            keywords = self.model.extract_keywords(
                text,
                keyphrase_ngram_range=(self.config.min_ngram, self.config.max_ngram),
                stop_words=self.config.stop_words,
                top_n=self.config.top_n
            )
            logger.info(f"Extracted {len(keywords)} keywords")
        except Exception as e:
            logger.error(f"Failed to extract keywords: {e}")
            raise
        
        # Convert to list of Keyword objects with additional metadata
        result = [
            Keyword(
                keyword=keyword,
                score=score,
                rank=idx + 1
            )
            for idx, (keyword, score) in enumerate(keywords)
        ]
        
        # Save results to JSON
        self._save_to_json(result, job_id)
        
        return result
    
    def _save_to_json(self, keywords: List[Keyword], job_id: str) -> None:
        """
        Save extracted keywords to a JSON file.
        
        Args:
            keywords: List of Keyword objects with keywords and their scores
            job_id: Identifier for the job
        """
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_dir = os.path.join(self.config.output_dir, f"JOB_{job_id}_{timestamp}")
        
        # Create output directory if it doesn't exist
        os.makedirs(output_dir, exist_ok=True)
        
        # Create the result model
        result = KeywordExtractionResult(
            keywords=keywords,
            job_id=job_id,
            timestamp=timestamp
        )
        
        # Save keywords to JSON file
        output_file = os.path.join(output_dir, "keywords.json")
        try:
            with open(output_file, 'w') as f:
                json.dump(result.dict(), f, indent=2)
            logger.info(f"Saved keywords to {output_file}")
        except Exception as e:
            logger.error(f"Failed to save keywords to JSON: {e}")
            raise
