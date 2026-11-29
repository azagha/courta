from fastapi import FastAPI
from app.routers.facility_router import router as facility_router
from app.config.database import get_db_connection

app = FastAPI(title="COURTA API")
app.include_router(facility_router)

@app.get("/")
def home():
    return {"message": "Welcome to COURTA API"}


@app.get("/test-db") 

def test_db():
    connection = get_db_connection()

    connection.close()

    return {"message": "Database connected successfully!"}