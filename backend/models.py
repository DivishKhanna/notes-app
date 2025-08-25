from database import base
from sqlalchemy import Column, Integer, String, Boolean, Float, DateTime

class Note(base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(String)
    