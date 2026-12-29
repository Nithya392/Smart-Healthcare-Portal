from sqlalchemy import Column, Integer, Text, Date, ForeignKey
from backend.database import Base

class MedicalRecord(Base):
    __tablename__ = "medical_records"

    record_id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.patient_id"))
    record_details = Column(Text)
    record_date = Column(Date)