from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from sqlalchemy.orm import Session
from pwdlib import PasswordHash
from datetime import date, time, datetime, timedelta, timezone
import jwt
import os
import secrets
import traceback

from backend.database import SessionLocal
from backend.models.user import User
from backend.models.patient import Patient
from backend.models.doctor import Doctor
from backend.models.appointment import Appointment
from backend.models.doctor_schedule import DoctorSchedule

app = FastAPI(title="HealthConnect API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:5500",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

password_hash = PasswordHash.recommended()
SECRET_KEY = os.getenv("JWT_SECRET") or secrets.token_hex(32)
ALGORITHM = "HS256"
security = HTTPBearer()


# DATABASE CONNECTION
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# HOME
@app.get("/")
def home():
    return {"message": "HealthConnect Backend Running"}


# HEALTH CHECK
@app.get("/health")
def health():
    return {"status": "healthy"}


# REGISTRATION MODEL
class PatientRegister(BaseModel):
    username: str
    password: str
    full_name: str
    age: int
    gender: str
    phone: str
    address: str
    email: str = None


# PATIENT REGISTRATION
@app.post("/register")
def register_patient(
    patient: PatientRegister,
    db: Session = Depends(get_db)
):
    try:
        existing = db.query(User).filter(
            User.username == patient.username
        ).first()

        if existing:
            raise HTTPException(
                status_code=400,
                detail="Username already exists"
            )

        if patient.email:
            existing_email = db.query(User).filter(
                User.email == patient.email
            ).first()

            if existing_email:
                raise HTTPException(
                    status_code=400,
                    detail="Email already exists"
                )

        new_user = User(
            username=patient.username,
            password_hash=password_hash.hash(patient.password),
            role="patient",
            account_status="active",
            email=patient.email
        )

        db.add(new_user)
        db.flush()

        new_patient = Patient(
            user_id=new_user.user_id,
            full_name=patient.full_name,
            age=patient.age,
            gender=patient.gender,
            phone=patient.phone,
            address=patient.address
        )

        db.add(new_patient)
        db.flush()

        result = {
            "message": "Patient registered successfully",
            "patient_id": new_patient.patient_id,
            "username": new_user.username
        }

        db.commit()
        return result

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail="Registration failed. Check terminal."
        )


# LOGIN MODELS
class PatientLogin(BaseModel):
    username: str
    password: str


class EmailLogin(BaseModel):
    email: str
    password: str


# TOKEN GENERATION
def create_token(user):
    return jwt.encode(
        {
            "sub": str(user.user_id),
            "role": user.role,
            "exp": datetime.now(timezone.utc) + timedelta(hours=1)
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# VERIFY LOGIN
def verify_login(user, password):
    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    try:
        valid = password_hash.verify(
            password,
            user.password_hash
        )
    except ValueError:
        valid = False

    if not valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    if user.account_status != "active":
        raise HTTPException(
            status_code=403,
            detail="Account inactive"
        )

    return {
        "message": "Login successful",
        "username": user.username,
        "role": user.role,
        "user": {
            "user_id": user.user_id,
            "email": user.email,
            "role": user.role
        },
        "token": create_token(user),
        "token_type": "bearer"
    }


# USERNAME LOGIN
@app.post("/login")
def login_patient(
    data: PatientLogin,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.username == data.username,
        User.role == "patient"
    ).first()

    return verify_login(user, data.password)


# EMAIL LOGIN
@app.post("/api/auth/login")
def email_login(
    data: EmailLogin,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == data.email
    ).first()

    return verify_login(user, data.password)


# AUTHENTICATED USER
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    try:
        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            options={"require": ["sub", "exp"]}
        )

        user_id = int(payload["sub"])

    except (jwt.InvalidTokenError, ValueError, KeyError):
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    user = db.query(User).filter(
        User.user_id == user_id
    ).first()

    if not user or user.account_status != "active":
        raise HTTPException(
            status_code=401,
            detail="Invalid user"
        )

    return user


# DOCTOR LISTING
@app.get("/doctors")
@app.get("/api/doctors")
def get_doctors(
    specialization: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(Doctor)

    if specialization:
        query = query.filter(
            Doctor.specialization == specialization
        )

    doctors = query.all()

    return [
        {
            "doctor_id": doctor.doctor_id,
            "user_id": doctor.user_id,
            "specialization": doctor.specialization,
            "department": doctor.department,
            "phone": doctor.phone
        }
        for doctor in doctors
    ]


# APPOINTMENT MODEL
class AppointmentCreate(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_date: date
    appointment_time: time
    reason: str


# APPOINTMENT BOOKING
@app.post("/api/appointments")
def book_appointment(
    data: AppointmentCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    patient = db.query(Patient).filter(
        Patient.patient_id == data.patient_id,
        Patient.user_id == user.user_id
    ).first()

    if user.role != "patient" or not patient:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    doctor = db.query(Doctor).filter(
        Doctor.doctor_id == data.doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    existing = db.query(Appointment).filter(
        Appointment.doctor_id == data.doctor_id,
        Appointment.appointment_date == data.appointment_date,
        Appointment.appointment_time == data.appointment_time
    ).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Appointment time already booked"
        )

    appointment = Appointment(
        patient_id=data.patient_id,
        doctor_id=data.doctor_id,
        appointment_date=data.appointment_date,
        appointment_time=data.appointment_time,
        reason=data.reason,
        status="Pending"
    )

    db.add(appointment)
    db.commit()
    db.refresh(appointment)

    return {
        "appointment_id": appointment.appointment_id,
        "booking_status": appointment.status,
        "message": "Appointment booked successfully"
    }


# DOCTOR SCHEDULES
@app.get("/api/doctors/{id}/slots")
def get_doctor_slots(
    id: int,
    date: date,
    db: Session = Depends(get_db)
):
    schedules = db.query(DoctorSchedule).filter(
        DoctorSchedule.doctor_id == id,
        DoctorSchedule.available_date == date
    ).all()

    result = []

    for slot in schedules:
        booked = db.query(Appointment).filter(
            Appointment.doctor_id == id,
            Appointment.appointment_date == date,
            Appointment.appointment_time >= slot.start_time,
            Appointment.appointment_time < slot.end_time
        ).first()

        result.append({
            "schedule_id": slot.schedule_id,
            "doctor_id": slot.doctor_id,
            "available_date": slot.available_date,
            "start_time": str(slot.start_time),
            "end_time": str(slot.end_time),
            "availability_status": (
                "Booked" if booked else "Available"
            )
        })

    return result


# SECURE PATIENT PROFILE
@app.get("/api/patients/me")
def get_patient_profile(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "patient":
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    patient = db.query(Patient).filter(
        Patient.user_id == user.user_id
    ).first()

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return {
        "patient_id": patient.patient_id,
        "user_id": patient.user_id,
        "full_name": patient.full_name,
        "age": patient.age,
        "gender": patient.gender,
        "phone": patient.phone,
        "address": patient.address
    }


# PATIENT APPOINTMENT HISTORY
@app.get("/api/appointments/me")
def get_my_appointments(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "patient":
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    patient = db.query(Patient).filter(
        Patient.user_id == user.user_id
    ).first()

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    appointments = db.query(Appointment).filter(
        Appointment.patient_id == patient.patient_id
    ).order_by(
        Appointment.appointment_date.desc(),
        Appointment.appointment_time.desc()
    ).all()

    return [
        {
            "appointment_id": a.appointment_id,
            "patient_id": a.patient_id,
            "doctor_id": a.doctor_id,
            "appointment_date": str(a.appointment_date),
            "appointment_time": str(a.appointment_time),
            "reason": a.reason,
            "status": a.status
        }
        for a in appointments
    ]

