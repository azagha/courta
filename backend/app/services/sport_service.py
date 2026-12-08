from app.repositories.sport_repository import (
    get_all_sports,
    get_sport_by_id
)

def get_sports():
    return get_all_sports()

def get_sport(sport_id: int):
    return get_sport_by_id(sport_id)