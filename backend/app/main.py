from fastapi import FastAPI
from app.config.database import get_db_connection

app = FastAPI(title="COURTA API")


@app.get("/")
def home():
    return {"message": "Welcome to COURTA API"}


@app.get("/test-db")
def test_db():

    
    connection = get_db_connection()

    connection.close()

    return {"message": "Database connected successfully!"}