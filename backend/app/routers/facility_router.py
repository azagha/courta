from fastapi import APIRouter
from app.services.facility_service import get_facilities

router = APIRouter(prefix="/facilities", tags=["Facilities"])

@router.get("/")
def read_facilities():
    facilities = get_facilities()

    return facilities