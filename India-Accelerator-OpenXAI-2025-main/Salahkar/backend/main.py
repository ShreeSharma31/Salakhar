import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import shutil

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/upload")
def upload_file(file: UploadFile = File(...)):
    file_location = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return {"filename": file.filename}

@app.post("/summarize")
def summarize(file_name: str):
    # TODO: Call Ollama model to summarize the document
    # For now, return a placeholder
    return {"summary": ["Bullet point 1", "Bullet point 2"]}

@app.post("/warn")
def warn(file_name: str):
    # TODO: Call Ollama model to analyze risks
    # For now, return a placeholder
    return {"warning": "Potential risk found!"}
