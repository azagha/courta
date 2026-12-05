from pydantic import BaseModel, EmailStr
from datetime import date, datetime

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserResponse(BaseModel):
    user_id: int
    username: str
    first_name: str
    last_name: str
    birth_date: date | None
    email: EmailStr
    phone_number: str
    created_at: datetime | None