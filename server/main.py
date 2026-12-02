import os
from pathlib import Path

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from datetime import datetime, timedelta, timezone
from jose import jwt, JWTError

import models, schemas
from ai_generator import (
    GENERATED_DIR,
    build_presentation_content,
    build_story_content,
    build_worksheet_content,
    create_presentation_file,
    create_story_file,
    create_worksheet_file,
)
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()
SESSION_SLIDES_DIR = Path(__file__).resolve().parent / "session-slides"

# Configuration (set these as environment variables on your host)
SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-change-me")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30 * 24 * 60  # 30 days for convenience

# Public URL of this backend, used to build download/slide links
BASE_URL = os.getenv("PUBLIC_URL", "http://localhost:8000").rstrip("/")

# CORS: comma-separated list of allowed frontend origins
origins = [
    o.strip().rstrip("/")
    for o in os.getenv("CORS_ORIGINS", "http://localhost:8080").split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


@app.get("/")
def read_root():
    return {"message": "Welcome to NeuroNest Backend"}


@app.post("/register", response_model=schemas.User)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")

    # Store plain text password as requested
    new_user = models.User(username=user.username, password=user.password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/login", response_model=schemas.Token)
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if not db_user:
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    # Check plain text password
    if db_user.password != user.password:
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    access_token = create_access_token(data={"sub": db_user.username})
    return {"access_token": access_token, "token_type": "bearer"}


# Optional: Verify token endpoint
@app.get("/users/me", response_model=schemas.User)
def read_users_me(token: str, db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(models.User).filter(models.User.username == username).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user


@app.post("/api/generate-presentation", response_model=schemas.GeneratedArtifactResponse)
def generate_presentation(payload: schemas.AIGenerateRequest):
    content = build_presentation_content(payload.topic, payload.description, payload.grade_level)
    filename = create_presentation_file(content)
    return {
        "title": content["title"],
        "description": content["summary"],
        "filename": filename,
        "download_url": f"{BASE_URL}/api/download/{filename}",
        "preview_kind": "slides",
        "slides": content["slides"],
        "sections": [],
    }


@app.post("/api/generate-worksheet", response_model=schemas.GeneratedArtifactResponse)
def generate_worksheet(payload: schemas.AIGenerateRequest):
    content = build_worksheet_content(payload.topic, payload.description, payload.grade_level)
    filename = create_worksheet_file(content)
    return {
        "title": content["title"],
        "description": content["summary"],
        "filename": filename,
        "download_url": f"{BASE_URL}/api/download/{filename}",
        "preview_kind": "document",
        "slides": [],
        "sections": content["sections"],
    }


@app.post("/api/generate-story", response_model=schemas.GeneratedArtifactResponse)
def generate_story(payload: schemas.AIGenerateRequest):
    content = build_story_content(payload.topic, payload.description, payload.grade_level)
    filename = create_story_file(content)
    return {
        "title": content["title"],
        "description": content["summary"],
        "filename": filename,
        "download_url": f"{BASE_URL}/api/download/{filename}",
        "preview_kind": "document",
        "slides": [],
        "sections": content["paragraphs"],
    }


@app.get("/api/download/{filename}")
def download_generated_file(filename: str):
    if Path(filename).name != filename:
        raise HTTPException(status_code=400, detail="Invalid filename")

    file_path = GENERATED_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Generated file not found")

    media_type = "application/octet-stream"
    if file_path.suffix == ".pptx":
        media_type = "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    elif file_path.suffix == ".pdf":
        media_type = "application/pdf"

    return FileResponse(path=file_path, filename=filename, media_type=media_type)


@app.get("/api/session-slides")
def list_session_slides():
    if not SESSION_SLIDES_DIR.exists():
        raise HTTPException(status_code=404, detail="Session slides directory not found")

    slides = sorted(SESSION_SLIDES_DIR.glob("slide*.png"))
    if not slides:
        raise HTTPException(status_code=404, detail="No session slides found")

    return {
        "slides": [
            {
                "name": slide.name,
                "url": f"{BASE_URL}/api/session-slides/{slide.name}",
            }
            for slide in slides
        ]
    }


@app.get("/api/session-slides/{filename}")
def get_session_slide(filename: str):
    if Path(filename).name != filename:
        raise HTTPException(status_code=400, detail="Invalid filename")

    file_path = SESSION_SLIDES_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Session slide not found")

    return FileResponse(path=file_path, filename=filename, media_type="image/png")
