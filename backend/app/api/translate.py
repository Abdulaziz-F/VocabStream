from fastapi import APIRouter

from app.schemas.translation import (
    TranslationRequest,
    TranslationResponse,
)
from app.services.translator import translate_word


router = APIRouter(
    prefix="/translate",
    tags=["Translation"],
)


@router.post(
    "",
    response_model=TranslationResponse,
)
def translate(
    data: TranslationRequest,
) -> TranslationResponse:
    return translate_word(data)