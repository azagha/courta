from fastapi import APIRouter, HTTPException
from app.services.court_service import (
    get_court,
    get_facility_courts,
    get_facility_sport_courts
)

from app.schemas.court_schema import CourtResponse

router = APIRouter(prefix="/courts", tags=["Courts"])

@router.get("/{court_id}", response_model=CourtResponse)
def read_court(court_id: int):
    court = get_court(court_id)

    if court is None:
        raise HTTPException(
            status_code=404,
            detail="Court not found"
        )

    return court

@router.get("/facility/{facility_id}", response_model=list[CourtResponse])
def read_facility_courts(facility_id: int):
    return get_facility_courts(facility_id)

@router.get("/facility/{facility_id}/sport/{sport_id}", response_model=list[CourtResponse])
def read_facility_sport_courts(facility_id: int, sport_id: int):
    return get_facility_sport_courts(facility_id, sport_id)