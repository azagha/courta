from app.repositories.facility_repository import get_all_facilities
from app.repositories.facility_repository import get_facility_by_id
from app.repositories.facility_repository import create_facility

def get_facilities():
    facilities = get_all_facilities()

    return facilities

def get_facility(facility_id):
    facility = get_facility_by_id(facility_id)

    return facility

def add_facility(facility):
    return create_facility(facility)