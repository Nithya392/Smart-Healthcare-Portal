from sqlalchemy import Column, Integer, Date, Time, ForeignKey
from backend.database import Base

class DoctorSchedule(Base):
    __tablename__ = "doctor_schedules"

    schedule_id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.doctor_id"))
    available_date = Column(Date)
    start_time = Column(Time)
    end_time = Column(Time)