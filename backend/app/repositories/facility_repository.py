from app.config.database import get_db_connection

def get_all_facilities():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute("SELECT *FROM facilities")

    facilities = cursor.fetchall()

    cursor.close()
    connection.close()

    return facilities

def get_facility_by_id(facility_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT *FROM facilities WHERE facility_id = %s", (facility_id,))

    facility = cursor.fetchone()

    cursor.close()
    connection.close()

    return facility

def create_facility(facility):
    connection = get_db_connection()
    cursor = connection.cursor()

    data = facility.model_dump()

    query = """
        INSERT INTO facilities
        (name, description, city, latitude, longitude, opening_time, closing_time, group_id)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
    """

    values = (
        data["name"],
        data["description"],
        data["city"],
        data["latitude"],
        data["longitude"],
        data["opening_time"],
        data["closing_time"],
        data["group_id"]
    )

    try:
        cursor.execute(query, values)
        connection.commit()
        return cursor.lastrowid
    
    finally:
        cursor.close()
        connection.close()


def update_facility(facility_id, facility):
    connection = get_db_connection()
    cursor = connection.cursor()

    data = facility.model_dump()

    query = """
        UPDATE facilities
        SET name = %s,
            description = %s,
            city = %s,
            latitude = %s,
            longitude = %s,
            opening_time = %s,
            closing_time = %s,
            group_id = %s
        WHERE facility_id = %s
    """

    values = (
        data["name"],
        data["description"],
        data["city"],
        data["latitude"],
        data["longitude"],
        data["opening_time"],
        data["closing_time"],
        data["group_id"],
        facility_id
    )

    try:
        cursor.execute(query, values)
        connection.commit()

        updated_rows = cursor.rowcount
        if updated_rows == 0:
            cursor.execute(
                "SELECT facility_id FROM facilities WHERE facility_id = %s",
                (facility_id,)
            )
            return cursor.fetchone() is not None

        return True
        
    finally:
        cursor.close()
        connection.close()
    
def delete_facility(facility_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
        DELETE FROM facilities
        WHERE facility_id = %s
    """

    cursor.execute(query, (facility_id,))

    deleted_rows = cursor.rowcount

    connection.commit()

    cursor.close()
    connection.close()

    return deleted_rows > 0


def get_facilities_by_sport(sport_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT DISTINCT f.*
            FROM facilities f
            JOIN courts c ON f.facility_id = c.facility_id
            WHERE c.sport_id = %s
            AND c.is_active = 1
            """,
            (sport_id,)
        )
        return cursor.fetchall()

    finally:
        cursor.close()
        connection.close()