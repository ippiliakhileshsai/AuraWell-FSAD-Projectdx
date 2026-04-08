# Pydantic models for MindHaven API
from pydantic import BaseModel

class User(BaseModel):
    id: str
    email: str
    name: str | None = None

class JournalEntry(BaseModel):
    id: str
    user_id: str
    content: str
    created_at: str
