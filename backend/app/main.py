from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.translate import router as translate_router
from app.api.vocabulary import router as vocabulary_router
from app.database.connection import Base, engine
from app import models


app = FastAPI(
    title="VocabStream API",
    version="1.0.0",
    description="Backend API for the VocabStream Chrome Extension.",
)


Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(translate_router)
app.include_router(vocabulary_router)


@app.get("/")
def root():
    return {
        "message": "VocabStream API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }