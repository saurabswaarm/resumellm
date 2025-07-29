"""
Keywords extraction and matching subsystem.

This package provides functionality for extracting keywords from job descriptions
and matching them against resume content.
"""

from .extractor import KeywordExtractor, KeywordExtractorConfig
from .matcher import KeywordMatcher, KeywordMatcherConfig, KeywordMatchResult

__all__ = [
    'KeywordExtractor',
    'KeywordExtractorConfig',
    'KeywordMatcher',
    'KeywordMatcherConfig',
    'KeywordMatchResult'
]
