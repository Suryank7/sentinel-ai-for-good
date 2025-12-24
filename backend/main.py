from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core import database
from app.models import inventory as models
from app.api import endpoints

# Create Database Tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Supply Chain Sentinel API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Router
app.include_router(endpoints.router, prefix="/api/v1", tags=["Inventory"])

@app.get("/")
def read_root():
    return {"status": "active", "message": "Supply Chain Sentinel API is running", "docs_url": "/docs"}
