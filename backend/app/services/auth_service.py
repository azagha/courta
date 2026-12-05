from app.repositories.user_repository import get_user_by_email
from app.config.security import verify_password, create_access_token

def login_user(email: str, password: str) -> str | None:
    user = get_user_by_email(email)

    if user is None:
        return None

    if not verify_password(password, user["password_hash"]):
        return None

    return create_access_token(user["user_id"])
