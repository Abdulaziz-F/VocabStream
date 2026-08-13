const API_BASE_URL = "http://127.0.0.1:8000";

async function requestTranslation(word, sentence) {
    const response = await fetch(`${API_BASE_URL}/translate`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            word,
            sentence,
        }),
    });

    if (!response.ok) {
        throw new Error(
            `Translation request failed: ${response.status}`
        );
    }

    return response.json();
}

async function checkWord(word) {
    const normalizedWord = word.trim().toLowerCase();

    const response = await fetch(
        `${API_BASE_URL}/vocabulary/word/${encodeURIComponent(normalizedWord)}`
    );

    if (response.status === 404) {
        return {
            exists: false,
            data: null,
        };
    }

    if (!response.ok) {
        throw new Error(
            `Check word request failed: ${response.status}`
        );
    }

    return {
        exists: true,
        data: await response.json(),
    };
}

async function saveWord(
    word,
    translation,
    sentence,
    meaning
) {
    const response = await fetch(`${API_BASE_URL}/vocabulary`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            word,
            translation,
            sentence,
            meaning,
        }),
    });

    if (response.status === 409) {
        return {
            alreadySaved: true,
            data: null,
        };
    }

    if (!response.ok) {
        throw new Error(
            `Save request failed: ${response.status}`
        );
    }

    return {
        alreadySaved: false,
        data: await response.json(),
    };
}

async function getAllWords() {
    const response = await fetch(
        `${API_BASE_URL}/vocabulary`
    );

    if (!response.ok) {
        throw new Error(
            `Get vocabulary request failed: ${response.status}`
        );
    }

    return response.json();
}

window.VocabStreamAPI = {
    requestTranslation,
    checkWord,
    saveWord,
    getAllWords,
};