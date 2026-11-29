from app.repositories.facility_repository import get_all_facilities
from app.repositories.facility_repository import get_facility_by_id

def get_facilities():
    facilities = get_all_facilities()

    return facilities

def get_facility(facility_id):
    facility = get_facility_by_id(facility_id)

    return facility