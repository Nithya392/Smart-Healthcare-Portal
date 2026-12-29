from sqlalchemy import Column, Integer, Text, ForeignKey
from backend.database import Base

class Prescription(Base):
    __tablename__ = "prescriptions"

    prescription_id = Column(Integer, primary_key=True, index=True)
    appointment_id = Column(Integer, ForeignKey("appointments.appointment_id"))
    medicines = Column(Text)
    instructions = Column(Text)