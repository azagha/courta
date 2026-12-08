from app.repositories.court_repository import(
    get_court_by_id,
    get_courts_by_facility,
    get_courts_by_facility_and_sport
)

def get_court(court_id: int):
    return get_court_by_id(court_id)

def get_facility_courts(facility_id: int):
    return get_courts_by_facility(facility_id)

def get_facility_sport_courts(facility_id: int, sport_id: int):
    return get_courts_by_facility_and_sport(facility_id, sport_id)