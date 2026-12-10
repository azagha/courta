from pydantic import BaseModel, Field

class CourtResponse(BaseModel):
    court_id: int
    facility_id: int
    sport_id: int
    court_name: str
    is_active: bool

class CourtCreate(BaseModel):
    facility_id: int = Field(gt=0)
    sport_id: int = Field(gt=0)
    court_name: str = Field(min_length=1)

class CourtUpdate(BaseModel):
    court_name: str = Field(min_length=1)

class CourtStatusUpdate(BaseModel):
    is_active: bool