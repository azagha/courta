from fastapi import APIRouter, HTTPException
from app.services.sport_service import get_sports, get_sport
from app.schemas.sport_schema import SportResponse

router = APIRouter(prefix='/sports', tags=['Sports'])

@router.get("/", response_model=list[SportResponse])
def read_sports():
    return get_sports()


@router.get("/{sport_id}", response_model=SportResponse)
def read_sport(sport_id: int):
    sport = get_sport(sport_id)

    if sport is None:
        raise HTTPException(
            status_code=404, 
            detail="Sport not found"
        )
    return sport