from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import uvicorn
from models import Provider
from agents import AgentManager

app = FastAPI(title="HealthIQ API", description="AI-Based Provider Data Validation System")

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for prototype
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent_manager = AgentManager()

# In-memory mock database
MOCK_DB: List[Provider] = []

@app.on_event("startup")
async def startup_event():
    # Seed with some data
    initial_data = [
        {
            "npi": "1234567890",
            "name": "Dr. Sarah Smith",
            "specialty": "Cardiology",
            "address": "123 Heart Way, New York, NY",
            "phone": "212-555-0199",
            "license_status": "Active"
        },
        {
            "npi": "9876543210",
            "name": "Dr. John Doe",
            "specialty": "Dermatology",
            "address": "456 Skin Ln, Los Angeles, CA",
            "phone": "310-555-0122",
            "license_status": "Expired"
        },
         {
            "npi": "1122334455",
            "name": "Dr. Emily Chen",
            "specialty": "Pediatrics",
            "address": "789 Kid St, Chicago, IL",
            "phone": "312-555-0133",
            "license_status": "Active"
        }
    ]
    for data in initial_data:
        provider = await agent_manager.process_provider(data)
        MOCK_DB.append(provider)

@app.get("/api/providers", response_model=List[Provider])
async def get_providers():
    return MOCK_DB

@app.get("/api/providers/{npi}", response_model=Provider)
async def get_provider(npi: str):
    for p in MOCK_DB:
        if p.npi == npi:
            return p
    raise HTTPException(status_code=404, detail="Provider not found")

@app.post("/api/validate/{npi}", response_model=Provider)
async def validate_provider(npi: str):
    # In a real app, this might trigger a re-validation
    # For prototype, we'll just return the existing one or re-process
    for i, p in enumerate(MOCK_DB):
        if p.npi == npi:
            # Re-run validation simulation
            # Convert back to dict to re-process (simulating fresh check)
            p_dict = p.dict(exclude={"validation", "certifications", "affiliations"})
            updated_provider = await agent_manager.process_provider(p_dict)
            MOCK_DB[i] = updated_provider
            return updated_provider
    raise HTTPException(status_code=404, detail="Provider not found")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
