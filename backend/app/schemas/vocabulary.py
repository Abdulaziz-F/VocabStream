from datetime import datetime

from pydantic import BaseModel, ConfigDict


class SaveWordRequest(BaseModel):
    word: str
    translation: str
    sentence: str
    meaning: str


class SavedWordResponse(BaseModel):
    id: int
    word: str
    translation: str
    sentence: str
    meaning: str
    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )