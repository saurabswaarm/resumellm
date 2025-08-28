#!/usr/bin/env python3
"""
Test script for the keywords module.
"""
import os
import sys
import argparse
import logging
from typing import Dict, Any

# Add the project root to the Python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))

from src.keywords.models import KeywordExtractorConfig, KeywordMatcherConfig
from src.keywords.extractor import KeywordExtractor
from src.keywords.matcher import KeywordMatcher

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def main():
    """Main function to test the keywords module."""
    parser = argparse.ArgumentParser(description="Test the keywords module")
    parser.add_argument("--job-text", type=str, required=True, help="Path to job description text file")
    parser.add_argument("--resume-text", type=str, required=True, help="Path to resume text file")
    parser.add_argument("--job-id", type=str, default="test_job", help="Job identifier")
    parser.add_argument("--resume-id", type=str, default="test_resume", help="Resume identifier")
    args = parser.parse_args()
    
    # Read job description and resume text
    try:
        with open(args.job_text, 'r') as f:
            job_text = f.read()
        
        with open(args.resume_text, 'r') as f:
            resume_text = f.read()
    except Exception as e:
        logger.error(f"Failed to read input files: {e}")
        return
    
    # Extract keywords from job description
    logger.info("Initializing keyword extractor")
    extractor_config = KeywordExtractorConfig(
        top_n=15,
        min_ngram=1,
        max_ngram=3
    )
    extractor = KeywordExtractor(config=extractor_config)
    
    logger.info("Extracting keywords from job description")
    keywords = extractor.extract_keywords(job_text, args.job_id)
    
    # Match keywords with resume
    logger.info("Initializing keyword matcher")
    matcher_config = KeywordMatcherConfig(
        similarity_threshold=0.6
    )
    matcher = KeywordMatcher(config=matcher_config)
    
    logger.info("Matching keywords with resume")
    match_result = matcher.match_keywords(keywords, resume_text, args.job_id, args.resume_id)
    
    # Print summary of results
    logger.info(f"Match percentage: {match_result.match_percentage:.2f}%")
    logger.info(f"Missing keywords: {', '.join(match_result.missing_keywords)}")

if __name__ == "__main__":
    main()
