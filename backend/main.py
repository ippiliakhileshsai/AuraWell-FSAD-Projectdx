from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import uuid
import datetime
import os

# Mock fallback for Supabase since key is empty
MOCK_ENTRIES = []

class JournalEntry(BaseModel):
    content: str

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/api/entries')
def get_entries():
    return {"data": sorted(MOCK_ENTRIES, key=lambda x: x["created_at"], reverse=True)}

@app.post('/api/entries')
def create_entry(entry: JournalEntry):
    new_entry = {
        "id": str(uuid.uuid4()),
        "user_id": "anonymous_user",
        "content": entry.content,
        "created_at": datetime.datetime.now().isoformat()
    }
    MOCK_ENTRIES.append(new_entry)
    return {"data": new_entry}

# Serve the compiled frontend
dist_dir = os.path.join(os.path.dirname(__file__), "..", "Frontend", "dist")

if os.path.exists(dist_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(dist_dir, "assets")), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        index_file = os.path.join(dist_dir, "index.html")
        return FileResponse(index_file)
