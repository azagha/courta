from pydantic import BaseModel

class SportResponse(BaseModel):
    sport_id: int
    name: str