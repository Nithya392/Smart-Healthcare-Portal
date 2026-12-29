from sqlalchemy import Column, Integer, String, Text, ForeignKey
from backend.database import Base


class Patient(Base):
    __tablename__ = "patients"

    patient_id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), nullable=False)
    full_name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(20))
    phone = Column(String(15))
    address = Column(Text)