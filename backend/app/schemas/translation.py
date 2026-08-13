from pydantic import BaseModel, Field


class TranslationRequest(BaseModel):
    word: str = Field(
        min_length=1,
        max_length=100,
    )
    sentence: str = Field(
        min_length=1,
        max_length=1000,
    )


class TranslationResponse(BaseModel):
    word: str
    translation: str
    sentence: str
    meaning: str