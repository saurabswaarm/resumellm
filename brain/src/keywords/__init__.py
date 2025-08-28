"""
Keywords extraction and matching subsystem.

This package provides functionality for extracting keywords from job descriptions
and matching them against resume content.
"""

from .models import (
    KeywordExtractorConfig, 
    Keyword,
    KeywordExtractionResult,
    KeywordMatcherConfig, 
    KeywordMatch, 
    KeywordMatchResult
)
from .extractor import KeywordExtractor
from .matcher import KeywordMatcher

__all__ = [
    'KeywordExtractor',
    'KeywordExtractorConfig',
    'Keyword',
    'KeywordExtractionResult',
    'KeywordMatcher',
    'KeywordMatcherConfig',
    'KeywordMatch',
    'KeywordMatchResult'
]
