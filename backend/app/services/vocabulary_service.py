from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.vocabulary import VocabularyWord
from app.schemas.vocabulary import SaveWordRequest


def get_all_words(
    database: Session,
) -> list[VocabularyWord]:
    statement = select(VocabularyWord).order_by(
        VocabularyWord.created_at.desc()
    )

    return list(
        database.scalars(statement).all()
    )


def get_word_by_name(
    database: Session,
    word: str,
) -> VocabularyWord | None:
    normalized_word = word.strip().lower()

    statement = select(VocabularyWord).where(
        VocabularyWord.word == normalized_word
    )

    return database.scalars(statement).first()


def save_word(
    database: Session,
    request: SaveWordRequest,
) -> VocabularyWord:
    normalized_word = request.word.strip().lower()

    saved_word = VocabularyWord(
        word=normalized_word,
        translation=request.translation.strip(),
        sentence=request.sentence.strip(),
        meaning=request.meaning.strip(),
    )

    database.add(saved_word)
    database.commit()
    database.refresh(saved_word)

    return saved_word