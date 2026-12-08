from app.schemas.facility_schema import FacilityCreate, FacilityUpdate
from fastapi import HTTPException, APIRouter
from app.services.facility_service import (
    get_facilities,
    get_facility,
    add_facility,
    edit_facility,
    remove_facility
)

router = APIRouter(prefix="/facilities", tags=["Facilities"])

@router.get("/")
def read_facilities(sport_id: int | None = None):
    return get_facilities(sport_id)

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

@router.put("/{facility_id}")
def update_existing_facility(facility_id: int, facility: FacilityUpdate):
    updated = edit_facility(facility_id, facility)

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Facility not found"
        )

    return {
        "message": "Facility updated successfully"
    }

@router.delete("/{facility_id}")
def delete_existing_facility(facility_id: int):
    deleted = remove_facility(facility_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Facility not found"
        )

    return {
        "message": "Facility deleted successfully"
    }