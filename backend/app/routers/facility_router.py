from fastapi import APIRouter
from app.services.facility_service import get_facilities, get_facility, add_facility
from app.schemas.facility_schema import FacilityCreate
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

@router.post("/")
def create_new_facility(facility: FacilityCreate):
    facility_id = add_facility(facility)

    return {
        "message": "Facility created successfully",
        "facility_id": facility_id
    }