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
        (name, description, city, latitude, longitude, opening_time, closing_time)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """

    values = (
        data["name"],
        data["description"],
        data["city"],
        data["latitude"],
        data["longitude"],
        data["opening_time"],
        data["closing_time"]
    )

    cursor.execute(query, values)
    connection.commit()

    facility_id = cursor.lastrowid

    cursor.close()
    connection.close()

    return facility_id


