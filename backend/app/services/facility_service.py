from app.repositories.facility_repository import get_all_facilities

def get_facilities():
    facilities = get_all_facilities()

    return facilities