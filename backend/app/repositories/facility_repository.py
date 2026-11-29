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