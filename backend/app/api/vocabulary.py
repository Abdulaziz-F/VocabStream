from typing import Annotated

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)
from sqlalchemy.orm import Session

from app.database.connection import get_database_session
from app.schemas.vocabulary import (
    SavedWordResponse,
    SaveWordRequest,
)
from app.services.vocabulary_service import (
    get_all_words,
    get_word_by_name,
    save_word,
)


router = APIRouter(
    prefix="/vocabulary",
    tags=["Vocabulary"],
)


DatabaseSession = Annotated[
    Session,
    Depends(get_database_session),
]


@router.get(
    "",
    response_model=list[SavedWordResponse],
)
def read_vocabulary_words(
    database: DatabaseSession,
) -> list[SavedWordResponse]:
    return get_all_words(database)


@router.get(
    "/word/{word}",
    response_model=SavedWordResponse,
)
def read_vocabulary_word(
    word: str,
    database: DatabaseSession,
) -> SavedWordResponse:
    saved_word = get_word_by_name(
        database=database,
        word=word,
    )

    if saved_word is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Word not found.",
        )

    return saved_word


@router.post(
    "",
    response_model=SavedWordResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_vocabulary_word(
    request: SaveWordRequest,
    database: DatabaseSession,
) -> SavedWordResponse:
    existing_word = get_word_by_name(
        database=database,
        word=request.word,
    )

    if existing_word is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Word already exists.",
        )

    return save_word(
        database=database,
        request=request,
    )