from app.repositories.facility_repository import get_all_facilities
from app.repositories.facility_repository import get_facility_by_id
from app.repositories.facility_repository import create_facility
from app.repositories.facility_repository import update_facility
from app.repositories.facility_repository import delete_facility
from app.repositories.facility_repository import get_facilities_by_sport
from mysql.connector import IntegrityError
from fastapi import HTTPException

def get_facilities(sport_id: int | None = None):
    if sport_id is not None:
        return get_facilities_by_sport(sport_id)

    return get_all_facilities()

def get_facility(facility_id):
    facility = get_facility_by_id(facility_id)

    return facility

def add_facility(facility):
    try:
        return create_facility(facility)
    
    except IntegrityError as e:
        if e.errno == 1452:
            raise HTTPException(
                status_code=404,
                detail="Facility group not found"
            )
        raise

def edit_facility(facility_id, facility):
    try:
        return update_facility(facility_id, facility)

    except IntegrityError as e:
        if e.errno == 1452:
            raise HTTPException(
                status_code=404,
                detail="Facility group not found"
            )
        raise

def remove_facility(facility_id):
    return delete_facility(facility_id)