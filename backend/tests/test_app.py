from fastapi.testclient import TestClient

# Import directly from the module instead of using relative imports
# This approach is more compatible with Pants' module resolution
from app import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Resume Backend API"}

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}
