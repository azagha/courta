from app.config.database import get_db_connection

def get_all_sports():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM sports")
        return cursor.fetchall()
    finally:
        cursor.close()
        connection.close()

def get_sport_by_id(sport_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM sports WHERE sport_id = %s", 
                       (sport_id,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()