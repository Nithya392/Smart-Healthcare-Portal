from sqlalchemy import Column, Integer, String, Date, Time, Text, ForeignKey
from backend.database import Base

class Appointment(Base):
    __tablename__ = "appointments"

    appointment_id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.patient_id"))
    doctor_id = Column(Integer, ForeignKey("doctors.doctor_id"))
    appointment_date = Column(Date)
    appointment_time = Column(Time)
    reason = Column(Text)
    status = Column(String(30), default="Pending")