from mysql.connector import IntegrityError
from fastapi import HTTPException
from app.repositories.court_repository import(
    get_court_by_id,
    get_courts_by_facility,
    get_courts_by_facility_and_sport,
    create_court,
    update_court,
    update_court_status,
    delete_court
)

def get_court(court_id: int):
    return get_court_by_id(court_id)

def get_facility_courts(facility_id: int):
    return get_courts_by_facility(facility_id)

def get_facility_sport_courts(facility_id: int, sport_id: int):
    return get_courts_by_facility_and_sport(facility_id, sport_id)

def add_court(court):
    try:
        return create_court(court)

    except IntegrityError as e:
        if e.errno == 1062:
            raise HTTPException(
                status_code=409,
                detail="Court name already exists in this facility"
            )

        if e.errno == 1452:
            raise HTTPException(
                status_code=404,
                detail="Facility or Sport not found"
            )

        raise


def edit_court(court_id: int, court):
    try:
        return update_court(court_id, court)

    except IntegrityError as e:
        if e.errno == 1062:
            raise HTTPException(
                status_code=409,
                detail="Court name already exists in this facility"
            )

        raise

def change_court_status(court_id: int, is_active: bool):
    return update_court_status(court_id, is_active)

def remove_court(court_id: int):
    try:
        return delete_court(court_id)

    except IntegrityError as e:
        if e.errno == 1451:
            raise HTTPException(
                status_code=409,
                detail="Court has reservations or matches. Deavtivate it or remove the records"
            )

        raise