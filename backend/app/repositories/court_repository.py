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

def create_court(court):
    connection = get_db_connection()
    cursor = connection.cursor()

    data = court.model_dump()

    try:
        cursor.execute(
            """
            INSERT INTO courts
            (facility_id, sport_id, court_name)
            VALUES (%s, %s, %s)
            """,
            (
                data["facility_id"],
                data["sport_id"],
                data["court_name"]
            )
        )
        connection.commit()
        return cursor.lastrowid

    finally:
        cursor.close()
        connection.close()

def update_court(court_id: int, court):
    connection = get_db_connection()
    cursor = connection.cursor()

    data = court.model_dump()

    try:
        cursor.execute(
            """
            UPDATE courts
            SET court_name = %s
            WHERE court_id = %s
            """,
            (
                data["court_name"],
                court_id
            )
        )
        connection.commit()

        if cursor.rowcount == 0:
            cursor.execute(
                "SELECT court_id FROM courts WHERE court_id = %s",
                (court_id,)
            )
            return cursor.fetchone() is not None
        
        return True
    finally:
        cursor.close()
        connection.close()


def update_court_status(court_id: int, is_active: bool):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            UPDATE courts
            SET is_active = %s
            WHERE court_id = %s
            """,
            (is_active, court_id)
        )

        connection.commit()

        if cursor.rowcount == 0:
            cursor.execute(
                "SELECT court_id FROM courts WHERE court_id = %s",
                (court_id,)
            )
            return cursor.fetchone() is not None

        return True

    finally:
        cursor.close()
        connection.close()


def delete_court(court_id: int):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            DELETE FROM courts
            WHERE court_id = %s
            """,
            (court_id,)
        )
        connection.commit()
        return cursor.rowcount > 0

    finally:
        cursor.close()
        connection.close()