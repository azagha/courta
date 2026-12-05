from pydantic import BaseModel, EmailStr, Field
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

class RegisterRequest(BaseModel):
    username: str = Field(min_length=3, max_length=20)
    first_name: str = Field(min_length=1, max_length=50)
    last_name: str = Field(min_length=1, max_length=50)
    birth_date: date | None = None
    email: EmailStr = Field(max_length=100)
    phone_number: str = Field(min_length=7, max_length=20)
    password: str = Field(min_length=8, max_length=128)   