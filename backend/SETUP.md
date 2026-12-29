# HealthConnect Backend Setup

## Technologies
Python, FastAPI, MySQL, SQLAlchemy, JWT

## Installation
pip install -r requirements.txt

## Database
Import backend/smart_healthcare_schema.sql using MySQL Workbench.
Database name: smart_healthcare

## Environment Variables
Set DATABASE_URL to your own MySQL connection URL.
Set JWT_SECRET to a private random secret.

## Start Backend
python -m uvicorn backend.main:app --port 8002

## API Documentation
Swagger: http://127.0.0.1:8002/docs
OpenAPI: http://127.0.0.1:8002/openapi.json

## Patient APIs
POST /register
POST /login
POST /api/auth/login
GET /api/doctors
GET /api/doctors/{id}/slots
POST /api/appointments
GET /api/patients/me

## Authentication
Use Authorization: Bearer TOKEN for protected APIs.

## Frontend Integration
Backend base URL: http://127.0.0.1:8002
CORS configured for local ports 3000, 5173 and 5500.
Localhost requires frontend and backend on the same computer.

Use fictional test data only.
