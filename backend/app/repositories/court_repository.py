from app.config.database import get_db_connection

def get_court_by_id(court_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary = True)

    try:
        cursor.execute(
            "SELECT * FROM courts WHERE court_id = %s",
            (court_id,)
        )
        return cursor.fetchone()
    finally:
        cursor.close()
        connection.close()

def get_courts_by_facility(facility_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT * FROM courts
            WHERE facility_id = %s AND is_active = 1
            """,
            (facility_id,)
        )
        return cursor.fetchall()
    
    finally:
        cursor.close()
        connection.close()

def get_courts_by_facility_and_sport(facility_id: int, sport_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT * FROM courts 
            WHERE facility_id = %s AND sport_id = %s
            AND is_active = 1
            """,
            (facility_id, sport_id)
        )
        return cursor.fetchall()
    
    finally:
        cursor.close()
        connection.close()
