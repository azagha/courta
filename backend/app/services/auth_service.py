from app.repositories.user_repository import (
    get_user_by_email,
    get_user_by_username,
    get_user_by_phone,
    create_user
)

from app.config.security import (
    verify_password,
    create_access_token,
    hash_password
)

from app.schemas.auth_schema import RegisterRequest
from mysql.connector.errors import IntegrityError


def login_user(email: str, password: str) -> str | None:
    user = get_user_by_email(email)

    if user is None:
        return None

    if not verify_password(password, user["password_hash"]):
        return None

    return create_access_token(user["user_id"])

def register_user(user: RegisterRequest) -> int:
    if get_user_by_username(user.username) is not None:
        raise ValueError("Username already exists")

    if get_user_by_email(user.email) is not None:
        raise ValueError("Email already exists")

    if get_user_by_phone(user.phone_number) is not None:
        raise ValueError("Phone number already exists")

    hashed_password = hash_password(user.password)

    try:
        return create_user(user, hashed_password)
    except IntegrityError as error:
        if error.errno == 1062:
            raise ValueError("Account information already exists") from error
        raise