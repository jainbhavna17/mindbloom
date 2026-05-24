from typing import Literal

from pydantic import BaseModel

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class UserLogin(UserBase):
    password: str

class User(UserBase):
    id: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str


class AIGenerateRequest(BaseModel):
    topic: str
    description: str = ""
    grade_level: str = "3rd Grade"


class SlidePreview(BaseModel):
    title: str
    bullets: list[str]
    speaker_notes: str = ""


class GeneratedArtifactResponse(BaseModel):
    title: str
    description: str
    filename: str
    download_url: str
    preview_kind: Literal["slides", "document"]
    slides: list[SlidePreview] = []
    sections: list[str] = []
