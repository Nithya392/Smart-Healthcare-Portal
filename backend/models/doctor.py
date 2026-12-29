from sqlalchemy import Column, Integer, String, ForeignKey
from backend.database import Base


class Doctor(Base):
    __tablename__ = "doctors"

    doctor_id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), nullable=False)
    specialization = Column(String(100))
    department = Column(String(100))
    phone = Column(String(15))