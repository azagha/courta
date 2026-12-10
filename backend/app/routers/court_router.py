from fastapi import APIRouter, HTTPException
from app.services.court_service import (
    get_court,
    get_facility_courts,
    get_facility_sport_courts,
    add_court,
    edit_court,
    change_court_status,
    remove_court
)

from app.schemas.court_schema import CourtResponse, CourtCreate, CourtUpdate, CourtStatusUpdate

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

@router.post("/", status_code=201)
def create_new_court(court: CourtCreate):
    court_id = add_court(court)

    return {
        "message": "Court created successfully",
        "court_id": court_id
    }

@router.put("/{court_id}")
def update_existing_court(court_id: int, court: CourtUpdate):
    updated = edit_court(court_id, court)

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Court not found"
        )

    return {
        "message": "Court updated successfully"
    }

@router.patch("/{court_id}/status")
def update_existing_court_status(court_id: int, status: CourtStatusUpdate):
    updated = change_court_status(court_id, status.is_active)

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Court not found"
        )

    return {
        "message": "Court status updated successfully"
    }


@router.delete("/{court_id}")
def delete_existing_court(court_id: int):
    deleted = remove_court(court_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Court not found"
        )

    return {
        "message": "Court deleted successfully"
    }