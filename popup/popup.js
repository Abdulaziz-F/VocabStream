const vocabularyList = document.querySelector(
  "#vocabulary-list"
);

const statusMessage = document.querySelector(
  "#status-message"
);

const wordCount = document.querySelector(
  "#word-count"
);

const searchInput = document.querySelector(
  "#search-input"
);

let savedWords = [];

function formatSavedDate(dateValue) {
  const date = new Date(dateValue);

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

function createWordCard(item) {
  const card = document.createElement("article");

  card.className = "word-card";

  card.innerHTML = `
    <div class="word-card-header">
      <h2></h2>
      <span class="translation"></span>
    </div>

    <p class="meaning"></p>

    <p class="sentence"></p>

    <p class="saved-date"></p>
  `;

  card.querySelector("h2").textContent =
    item.word;

  card.querySelector(".translation").textContent =
    item.translation;

  card.querySelector(".meaning").textContent =
    item.meaning;

  card.querySelector(".sentence").textContent =
    item.sentence;

  card.querySelector(".saved-date").textContent =
    `Saved ${formatSavedDate(item.created_at)}`;

  return card;
}

function renderWords(words) {
  vocabularyList.replaceChildren();

  if (words.length === 0) {
    const emptyMessage =
      document.createElement("div");

    emptyMessage.className = "no-results";

    emptyMessage.textContent =
      "No matching words found.";

    vocabularyList.appendChild(emptyMessage);

    return;
  }

  words.forEach((item) => {
    vocabularyList.appendChild(
      createWordCard(item)
    );
  });
}

function filterWords(searchValue) {
  const normalizedSearch =
    searchValue.trim().toLowerCase();

  if (!normalizedSearch) {
    renderWords(savedWords);
    return;
  }

  const filteredWords =
    savedWords.filter((item) => {
      const word =
        item.word.toLowerCase();

      const translation =
        item.translation.toLowerCase();

      const meaning =
        item.meaning.toLowerCase();

      return (
        word.includes(normalizedSearch) ||
        translation.includes(normalizedSearch) ||
        meaning.includes(normalizedSearch)
      );
    });

  renderWords(filteredWords);
}

async function loadVocabulary() {
  try {
    savedWords =
      await window.VocabStreamAPI.getAllWords();

    wordCount.textContent =
      `${savedWords.length} saved`;

    if (savedWords.length === 0) {
      statusMessage.textContent =
        "You have not saved any words yet.";

      return;
    }

    statusMessage.hidden = true;

    renderWords(savedWords);
  } catch (error) {
    console.error(
      "VocabStream popup error:",
      error
    );

    wordCount.textContent =
      "Offline";

    statusMessage.textContent =
      "Unable to load vocabulary. Make sure the Backend is running.";
  }
}

searchInput.addEventListener(
  "input",
  (event) => {
    filterWords(event.target.value);
  }
);

loadVocabulary();