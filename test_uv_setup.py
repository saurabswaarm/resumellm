#!/usr/bin/env python3
"""
Simple test script to verify UV setup and dependencies
"""

def test_imports():
    """Test that all required packages can be imported"""
    try:
        import fastapi
        print(f"✓ FastAPI: {fastapi.__version__}")
        
        import uvicorn
        print(f"✓ Uvicorn: {uvicorn.__version__}")
        
        import httpx
        print(f"✓ HTTPX: {httpx.__version__}")
        
        import pydantic
        print(f"✓ Pydantic: {pydantic.__version__}")
        
        import keybert
        print("✓ KeyBERT: imported successfully")
        
        import numpy
        print(f"✓ NumPy: {numpy.__version__}")
        
        import sklearn
        print(f"✓ Scikit-learn: {sklearn.__version__}")
        
        import sentence_transformers
        print("✓ Sentence Transformers: imported successfully")
        
        import torch
        print(f"✓ PyTorch: {torch.__version__}")
        
        import pdfplumber
        print("✓ PDFPlumber: imported successfully")
        
        import jinja2
        print(f"✓ Jinja2: {jinja2.__version__}")
        
        import openai
        print(f"✓ OpenAI: {openai.__version__}")
        
        import watchdog
        print("✓ Watchdog: imported successfully")
        
        import pytest
        print(f"✓ Pytest: {pytest.__version__}")
        
        print("\n✅ All dependencies imported successfully!")
        return True
        
    except ImportError as e:
        print(f"❌ Import error: {e}")
        return False

if __name__ == "__main__":
    print("Testing UV setup and dependencies...")
    test_imports()
