#!/usr/bin/env python3
"""
Unit tests for the KeywordMatcher class.
"""
import os
import json
import pytest
from unittest.mock import patch, MagicMock, Mock
import numpy as np
import torch
from pathlib import Path  # Add this import
from src.keywords.matcher import KeywordMatcher
from src.keywords.models import KeywordMatcherConfig, KeywordMatchResult, Keyword
from sentence_transformers import SentenceTransformer

@pytest.fixture
def sample_job_keywords():
    """Fixture providing sample job keywords as Keyword models."""
    return [
        Keyword(keyword="python developer", score=0.7272, rank=1),
        Keyword(keyword="machine learning", score=0.6332, rank=2),
        Keyword(keyword="data science", score=0.6108, rank=3),
        Keyword(keyword="cloud computing", score=0.5923, rank=4)
    ]

@pytest.fixture
def sample_resume_text():
    """Fixture providing sample resume text."""
    return """
    John Doe
    Software Engineer
    
    Professional Summary:
    Experienced Python developer with 5+ years of experience in data science and
    machine learning applications. Proficient in developing scalable solutions
    and implementing ML models.
    
    Skills:
    - Python, JavaScript, SQL
    - TensorFlow, PyTorch, scikit-learn
    - AWS, Docker, Kubernetes
    - Data analysis and visualization
    
    Experience:
    Data Science Engineer, ABC Tech (2018-2022)
    - Developed machine learning models for predictive analytics
    - Implemented data processing pipelines using Python
    - Collaborated with cross-functional teams to deliver ML solutions
    """

@pytest.fixture
def mock_sentence_transformer():
    """Fixture providing a mocked SentenceTransformer model."""
    with patch('sentence_transformers.SentenceTransformer') as mock:
        instance = mock.return_value
        
        # Mock the encode method to return predictable tensors
        def mock_encode(texts, convert_to_tensor=False):
            # Return a tensor with shape [len(texts), 3] (using 3 as embedding dimension for simplicity)
            if isinstance(texts, str):
                texts = [texts]
            result = torch.tensor([[0.1, 0.2, 0.3] for _ in range(len(texts))])
            return result
        
        instance.encode.side_effect = mock_encode
        yield instance

@pytest.fixture
def mock_cos_sim():
    """Fixture providing a mocked pytorch_cos_sim function."""
    with patch('sentence_transformers.util.pytorch_cos_sim') as mock:
        # Create a mock that returns different similarity scores for different inputs
        def mock_similarity(a, b):
            # This creates a tensor with predictable similarity scores
            # First keyword: high similarity (0.8)
            # Second keyword: medium similarity (0.6)
            # Third keyword: low similarity (0.4)
            # Fourth keyword: below threshold (0.3)
            idx = 0
            if hasattr(mock_similarity, 'call_count'):
                mock_similarity.call_count += 1
                idx = (mock_similarity.call_count - 1) % 4
            else:
                mock_similarity.call_count = 1
            
            # Create a tensor that has similarities for all resume segments
            # But make the max value match our predefined score
            similarities = [0.8, 0.6, 0.4, 0.3][idx]
            # Create a tensor with 4 values (number of resume segments)
            # The first value is our target similarity, others are lower
            sim_values = [similarities * 0.5, similarities * 0.3, similarities * 0.7, similarities]
            return torch.tensor([sim_values])
        
        mock.side_effect = mock_similarity
        yield mock

class TestKeywordMatcher:
    """Test cases for KeywordMatcher class."""
    
    def test_init(self):
        """Test initialization of KeywordMatcher."""
        config = KeywordMatcherConfig(
            model_name="all-MiniLM-L6-v2",
            similarity_threshold=0.5
        )
        with patch('sentence_transformers.SentenceTransformer'):
            matcher = KeywordMatcher(config=config)
            assert matcher.config.model_name == "all-MiniLM-L6-v2"
            assert matcher.config.similarity_threshold == 0.5
            # Assert that matcher.model exists and is of the patched type
            assert matcher.model is not None
            assert isinstance(matcher.model, SentenceTransformer)
    
    def test_split_text(self):
        """Test the _split_text method."""
        matcher = KeywordMatcher()
        
        # Test with multiple paragraphs
        text = "This is paragraph 1.\n\nThis is a longer paragraph that should be split into sentences. It has multiple sentences. Each should be separated.\n\nShort para."
        segments = matcher._split_text(text)
        
        # Check that we have the expected number of segments
        # - First paragraph should stay as one segment
        # - Second paragraph should be split into 3 sentences
        # - Third paragraph should stay as one segment
        assert len(segments) == 5
        assert segments[0] == "This is paragraph 1."
        assert "longer paragraph" in segments[1]
        assert "Short para." in segments[-1]
    
    @patch('datetime.datetime')
    def test_match_keywords(self, mock_datetime, sample_job_keywords, sample_resume_text, 
                           mock_sentence_transformer, mock_cos_sim, tmp_path):
        """Test keyword matching functionality."""
        # Set up mock datetime to return a predictable timestamp
        mock_datetime.now.return_value.strftime.return_value = "20250730_120000"
        # Set up temporary output directory
        output_dir = tmp_path / "output"
        output_dir.mkdir()
        
        # Create matcher with mocks and temp output
        config = KeywordMatcherConfig(
            similarity_threshold=0.5,
            output_dir=str(output_dir)
        )
        matcher = KeywordMatcher(config=config)
        matcher.model = mock_sentence_transformer
        
        # Mock the _split_text method to return predictable segments
        resume_segments = [
            "Experienced Python developer",
            "experience in data science",
            "machine learning applications",
            "AWS, Docker, Kubernetes"
        ]
        matcher._split_text = MagicMock(return_value=resume_segments)
        
        # Reset the call count for the mock_cos_sim
        if hasattr(mock_cos_sim.side_effect, 'call_count'):
            del mock_cos_sim.side_effect.call_count
        
        # Create a mock for the CPU tensor operation to return predictable indices
        # This matches the behavior in the matcher.py file where we first get the tensor
        # onto the CPU before finding the argmax
        with patch('torch.Tensor.cpu') as mock_cpu:
            # Make the CPU mock just return the original tensor for simplicity
            mock_cpu.return_value = torch.tensor([[0.4, 0.3, 0.7, 0.8]])
            
            # Match keywords
            result = matcher.match_keywords(
                sample_job_keywords, 
                sample_resume_text,
                "test_job",
                "test_resume"
            )
        
        # Verify results
        assert isinstance(result, KeywordMatchResult)
        assert result.job_id == "test_job"
        assert result.resume_id == "test_resume"
        assert len(result.matches) == len(sample_job_keywords)
        
        # Based on our mock setup:
        # First keyword (python developer): 0.8 > threshold (0.5) → present
        # Second keyword (machine learning): 0.6 > threshold (0.5) → present
        # Third keyword (data science): 0.4 < threshold (0.5) → not present
        # Fourth keyword (cloud computing): 0.3 < threshold (0.5) → not present
        assert result.matches[0].is_present == True
        assert result.matches[1].is_present == True
        assert result.matches[2].is_present == False
        assert result.matches[3].is_present == False
        
        # Verify match percentage (2 out of 4 = 50%)
        assert result.match_percentage == 50.0
        
        # Verify missing keywords
        assert len(result.missing_keywords) == 2
        assert "data science" in result.missing_keywords
        assert "cloud computing" in result.missing_keywords
        
        # Verify JSON was saved (check if a JOB_* directory was created)
        job_dirs = list(output_dir.glob("JOB_*"))
        assert len(job_dirs) == 1
        
        # Check if matches JSON exists in the job directory
        assert (job_dirs[0] / "keyword_matches_test_resume.json").exists()
    
    def test_config_defaults(self):
        """Test configuration defaults."""
        config = KeywordMatcherConfig()
        assert config.model_name == "all-MiniLM-L6-v2"
        assert config.similarity_threshold == 0.6
        assert config.output_dir == "output"
