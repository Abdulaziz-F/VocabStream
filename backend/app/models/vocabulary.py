from datetime import datetime

from sqlalchemy import DateTime, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.connection import Base


class VocabularyWord(Base):
    __tablename__ = "vocabulary_words"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    word: Mapped[str] = mapped_column(
        String(100),
        index=True,
    )

    translation: Mapped[str] = mapped_column(
        String(255),
    )

    sentence: Mapped[str] = mapped_column(
        Text,
    )

    meaning: Mapped[str] = mapped_column(
        Text,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
    )