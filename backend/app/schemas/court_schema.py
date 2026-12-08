from pydantic import BaseModel

class CourtResponse(BaseModel):
    court_id: int
    facility_id: int
    sport_id: int
    court_name: str
    is_active: bool