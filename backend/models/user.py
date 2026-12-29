from sqlalchemy import Column, Integer, String
from backend.database import Base

class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True)
    username = Column(String(100))
    password_hash = Column(String(255))
    role = Column(String(50))
    account_status = Column(String(50))
    email = Column(String(255), unique=True)