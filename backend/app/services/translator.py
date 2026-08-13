import json

from google import genai

from app.schemas.translation import (
    TranslationRequest,
    TranslationResponse,
)


client = genai.Client()


def translate_word(
    request: TranslationRequest,
) -> TranslationResponse:
    prompt = f"""
You are an English vocabulary tutor for Arabic-speaking learners.

Analyze the selected English word according to its meaning
inside the provided sentence.

Selected word:
{request.word}

Sentence:
{request.sentence}

Return only valid JSON using exactly this structure:
{{
  "translation": "Arabic translation of the word in this context",
  "meaning": "A short Arabic explanation of the contextual meaning"
}}

Requirements:
- Translate according to the sentence context.
- Use clear and simple Arabic.
- Do not include Markdown.
- Do not include text outside the JSON object.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
    )

    if not response.text:
        raise RuntimeError(
            "Gemini returned an empty response."
        )

    try:
        result = json.loads(response.text)
    except json.JSONDecodeError as error:
        raise RuntimeError(
            "Gemini returned invalid JSON."
        ) from error

    translation = result.get("translation")
    meaning = result.get("meaning")

    if not translation or not meaning:
        raise RuntimeError(
            "Gemini response is missing required fields."
        )

    return TranslationResponse(
        word=request.word,
        translation=translation,
        sentence=request.sentence,
        meaning=meaning,
    )