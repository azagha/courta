from app.config.database import get_db_connection
from app.schemas.auth_schema import RegisterRequest

def get_user_by_email(email: str):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM users WHERE email = %s",
            (email,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()

def get_user_by_id(user_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT user_id, username, first_name, last_name, birth_date,
                   email, phone_number, created_at
            FROM users
            WHERE user_id = %s
            """,
            (user_id,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()

def get_user_by_username(username: str):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT user_id FROM users WHERE username = %s",
            (username,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()

def get_user_by_phone(phone_number: str):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT user_id FROM users WHERE phone_number = %s",
            (phone_number,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()

def create_user(user: RegisterRequest, hashed_password: str) -> int:
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO users(
                username, first_name, last_name, birth_date,
                email, phone_number, password_hash
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (
                user.username,
                user.first_name,
                user.last_name,
                user.birth_date,
                user.email,
                user.phone_number,
                hashed_password              
            )
        )
        connection.commit()
        return cursor.lastrowid
    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()
