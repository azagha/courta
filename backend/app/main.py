from fastapi import FastAPI
from app.routers.facility_router import router as facility_router
from app.config.database import get_db_connection
from app.routers.auth_router import router as auth_router
from app.routers.sport_router import router as sport_router
from app.routers.court_router import router as court_router

app = FastAPI(title="COURTA API")
app.include_router(facility_router)
app.include_router(auth_router)
app.include_router(sport_router)
app.include_router(court_router)

@app.get("/")
def home():
    return {"message": "Welcome to COURTA API"}


@app.get("/test-db") 

def test_db():
    connection = get_db_connection()

    connection.close()

    return {"message": "Database connected successfully!"}