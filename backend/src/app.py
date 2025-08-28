from fastapi import FastAPI
import uvicorn

app = FastAPI(title="Resume Backend API")

@app.get("/")
async def root():
    return {"message": "Welcome to Resume Backend API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

def start():
    """Entry point for PEX binary"""
    uvicorn.run(app, host="0.0.0.0", port=8000)

if __name__ == "__main__":
    start()
