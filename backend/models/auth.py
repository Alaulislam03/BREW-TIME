
from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    display_name: str = Field(min_length=2, max_length=100)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
class LogoutRequest(BaseModel):
    access_token: str
    refresh_token: str


class AccessTokenRequest(BaseModel):
    access_token: str = Field(min_length=1)