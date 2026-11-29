from fastapi import APIRouter
from app.services.facility_service import get_facilities, get_facility
from fastapi import HTTPException, APIRouter

router = APIRouter(prefix="/facilities", tags=["Facilities"])

@router.get("/")
def read_facilities():
    facilities = get_facilities()

    return facilities

@router.get("/{facility_id}")
def read_facility(facility_id: int):
    facility = get_facility(facility_id)

    if facility is None:
        raise HTTPException(status_code=404, detail="Facility not found")
    
    return facility