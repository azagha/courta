from pydantic import BaseModel, Field
from datetime import time
from decimal import Decimal

class FacilityCreate(BaseModel):
    name: str = Field(max_length=50)
    description: str | None = None
    city: str = Field(max_length=50)
    latitude: Decimal | None = Field(default=None, ge=-90, le=90)
    longitude: Decimal | None = Field(default=None, ge=-180, le=180)
    opening_time: time
    closing_time: time
    group_id: int = Field(gt=0)

class FacilityUpdate(BaseModel):
    name: str = Field(max_length=50)
    description: str | None = None
    city: str = Field(max_length=50)
    latitude: Decimal | None = Field(default=None, ge=-90, le=90)
    longitude: Decimal | None = Field(default=None, ge=-180, le=180)
    opening_time: time
    closing_time: time   
    group_id: int = Field(gt=0)