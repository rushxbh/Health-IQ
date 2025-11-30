from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime
from enum import Enum

class ValidationStatus(str, Enum):
    VERIFIED = "Verified"
    FLAGGED = "Flagged"
    PENDING = "Pending"

class Discrepancy(BaseModel):
    field: str
    issue: str
    severity: str  # "High", "Medium", "Low"

class ValidationResult(BaseModel):
    confidence_score: float = Field(..., ge=0, le=100)
    validation_status: ValidationStatus
    last_verified_at: datetime
    discrepancies: List[Discrepancy] = []
    sources_checked: List[str] = []

class Provider(BaseModel):
    npi: str
    name: str
    specialty: str
    address: str
    phone: str
    license_status: str
    
    # Validation Metadata
    validation: Optional[ValidationResult] = None
    
    # Enriched Data (optional)
    certifications: List[str] = []
    affiliations: List[str] = []

    class Config:
        json_schema_extra = {
            "example": {
                "npi": "1234567890",
                "name": "Dr. Jane Doe",
                "specialty": "Cardiology",
                "address": "123 Medical Center Dr, New York, NY",
                "phone": "555-0123",
                "license_status": "Active"
            }
        }
