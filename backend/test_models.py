from backend.database import Base, engine
from backend.models import *

print("All models imported successfully!")

Base.metadata.create_all(bind=engine)

print("Database models checked successfully!")