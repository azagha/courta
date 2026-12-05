from fastapi import APIRouter, HTTPException, Depends
from app.schemas.auth_schema import LoginRequest, TokenResponse
from app.services.auth_service import login_user
from app.dependencies.auth_dependency import get_current_user
from app.schemas.auth_schema import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login", response_model=TokenResponse)
def login(request: LoginRequest):
    token = login_user(request.email, request.password)

    if token is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return TokenResponse(access_token=token)

@router.get("/me", response_model=UserResponse)
def get_me(current_user: dict= Depends(get_current_user)):
    return current_user