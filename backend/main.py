from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware
import models, schemas, crud, database


app = FastAPI()


origins = ["*"]


app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)

models.base.metadata.create_all(bind=database.engine)

@app.get("/notes", response_model = List[schemas.NoteOut])
def get_notes(db: Session = Depends(database.get_db)):
    return crud.get_notes(db)

@app.post("/notes", response_model = schemas.NoteOut)
def create_note(note: schemas.NoteCreate, db: Session = Depends(database.get_db)):
    return crud.create_note(db, note)

@app.delete("/notes/{note_id}")
def delete_note(note_id: int, db: Session = Depends(database.get_db)):
    db_note = crud.delete_note(db, note_id)
    if not db_note:
        raise HTTPException(status_code = 404, detail = "Note not found")
    return {"message": "Note has been deleted successfully"}

@app.put("/notes/{note_id}", response_model = schemas.NoteOut)
def update_note(note_id: int, note: schemas.NoteUpdate, db: Session = Depends(database.get_db)):
    db_note = crud.update_note(db, note_id, note)
    if not db_note:
        raise HTTPException(status_code = 404, detail = "Note not found")
    return db_note

