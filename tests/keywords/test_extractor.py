#!/usr/bin/env python3
"""
Unit tests for the KeywordExtractor class.
"""
import os
import json
import pytest
from unittest.mock import patch, MagicMock
from src.keywords.extractor import KeywordExtractor, KeywordExtractorConfig
from keybert import KeyBERT

@pytest.fixture
def sample_job_text():
    """Fixture providing sample job description text."""
    return """
    Senior Python Developer
    
    About the Role:
    We are looking for an experienced Python Developer to join our data science team.
    The ideal candidate will have strong experience with machine learning libraries,
    data processing, and cloud infrastructure.
    """

@pytest.fixture
def mock_keybert():
    """Fixture providing a mocked KeyBERT model."""
    with patch('keybert.KeyBERT') as mock:
        instance = mock.return_value
        # Mock the extract_keywords method to return predictable results
        instance.extract_keywords.return_value = [
            ("python developer", 0.7272),
            ("experienced python", 0.6332),
            ("data science", 0.6108)
        ]
        yield instance

class TestKeywordExtractor:
    """Test cases for KeywordExtractor class."""
    
    def test_init(self):
        """Test initialization of KeywordExtractor."""
        config = KeywordExtractorConfig(
            model_name="distilbert-base-nli-mean-tokens",
            top_n=10,
            min_ngram=1,
            max_ngram=2
        )
        with patch('keybert.KeyBERT'):
            extractor = KeywordExtractor(config=config)
            assert extractor.config.model_name == "distilbert-base-nli-mean-tokens"
            assert extractor.config.top_n == 10
            # Assert that extractor.model exists and is of the patched type
            assert extractor.model is not None
            assert isinstance(extractor.model, KeyBERT)
    
    def test_extract_keywords(self, sample_job_text, mock_keybert, tmp_path):
        """Test keyword extraction functionality."""
        # Set up temporary output directory
        output_dir = tmp_path / "output"
        output_dir.mkdir()
        
        # Create extractor with mock and temp output
        config = KeywordExtractorConfig(output_dir=str(output_dir))
        extractor = KeywordExtractor(config=config)
        extractor.model = mock_keybert
        
        # Extract keywords
        result = extractor.extract_keywords(sample_job_text, "test_job")
        
        # Verify results
        assert len(result) == 3
        assert result[0]["keyword"] == "python developer"
        assert result[0]["score"] == 0.7272
        assert result[0]["rank"] == 1
        
        # Verify JSON was saved (check if a JOB_* directory was created)
        job_dirs = list(output_dir.glob("JOB_*"))
        assert len(job_dirs) == 1
        
        # Check if keywords.json exists in the job directory
        assert (job_dirs[0] / "keywords.json").exists()
    
    def test_config_validation(self):
        """Test configuration validation."""
        # This should fail because max_ngram < min_ngram
        with pytest.raises(ValueError):
            KeywordExtractorConfig(min_ngram=3, max_ngram=2)