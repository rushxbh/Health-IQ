import random
from datetime import datetime
from typing import Dict, Any
from models import Provider, ValidationResult, ValidationStatus, Discrepancy

class AgentManager:
    def __init__(self):
        self.ingestion_agent = IngestionAgent()
        self.validation_agent = ValidationAgent()
        self.enrichment_agent = EnrichmentAgent()
        self.scoring_agent = ScoringAgent()

    async def process_provider(self, provider_data: Dict[str, Any]) -> Provider:
        # 1. Ingestion
        provider = self.ingestion_agent.parse(provider_data)
        
        # 2. Validation
        validation_data = await self.validation_agent.validate(provider)
        
        # 3. Enrichment
        enriched_data = await self.enrichment_agent.enrich(provider)
        provider.certifications = enriched_data.get("certifications", [])
        provider.affiliations = enriched_data.get("affiliations", [])
        
        # 4. Scoring
        score_result = self.scoring_agent.calculate_score(validation_data, enriched_data)
        
        provider.validation = score_result
        return provider

class IngestionAgent:
    def parse(self, data: Dict[str, Any]) -> Provider:
        # Simulating parsing logic
        return Provider(**data)

class ValidationAgent:
    async def validate(self, provider: Provider) -> Dict[str, Any]:
        # Mock API calls
        npi_valid = self._mock_npi_registry(provider.npi)
        address_valid = self._mock_google_maps(provider.address)
        
        discrepancies = []
        if not npi_valid:
            discrepancies.append(Discrepancy(field="npi", issue="NPI not found in registry", severity="High"))
        if not address_valid:
            discrepancies.append(Discrepancy(field="address", issue="Address does not match geolocation", severity="Medium"))
            
        return {
            "npi_valid": npi_valid,
            "address_valid": address_valid,
            "discrepancies": discrepancies
        }

    def _mock_npi_registry(self, npi: str) -> bool:
        # Simulate 90% success rate
        return random.random() > 0.1

    def _mock_google_maps(self, address: str) -> bool:
        # Simulate 85% success rate
        return random.random() > 0.15

class EnrichmentAgent:
    async def enrich(self, provider: Provider) -> Dict[str, Any]:
        # Mock enrichment
        certifications = ["Board Certified"] if random.random() > 0.3 else []
        affiliations = ["City Hospital"] if random.random() > 0.4 else []
        return {
            "certifications": certifications,
            "affiliations": affiliations
        }

class ScoringAgent:
    def calculate_score(self, validation_data: Dict[str, Any], enriched_data: Dict[str, Any]) -> ValidationResult:
        discrepancies = validation_data["discrepancies"]
        base_score = 100.0
        
        for d in discrepancies:
            if d.severity == "High":
                base_score -= 30
            elif d.severity == "Medium":
                base_score -= 15
            else:
                base_score -= 5
                
        # Bonus for enrichment
        if enriched_data["certifications"]:
            base_score += 5
            
        final_score = max(0.0, min(100.0, base_score))
        
        status = ValidationStatus.VERIFIED
        if final_score < 70:
            status = ValidationStatus.FLAGGED
        elif final_score < 90:
            status = ValidationStatus.PENDING
            
        return ValidationResult(
            confidence_score=final_score,
            validation_status=status,
            last_verified_at=datetime.now(),
            discrepancies=discrepancies,
            sources_checked=["NPI Registry", "Google Maps API", "State Board"]
        )
