window.VocabStream = window.VocabStream || {};

window.VocabStream.tooltip = {
  element: null,
  currentResult: null,

  create() {
    if (this.element) {
      return;
    }

    this.element = document.createElement("div");
    this.element.id = "vocabstream-tooltip";
    this.element.hidden = true;

    this.element.innerHTML = `
      <button
        id="vocabstream-tooltip-close"
        type="button"
        aria-label="Close"
      >
        ×
      </button>

      <div id="vocabstream-tooltip-word"></div>

      <div id="vocabstream-tooltip-sentence"></div>

      <div id="vocabstream-tooltip-translation"></div>

      <div id="vocabstream-tooltip-meaning"></div>

      <div id="vocabstream-tooltip-status"></div>

      <button
        id="vocabstream-tooltip-save"
        type="button"
        hidden
      >
        ⭐ Save
      </button>
    `;

    document.body.appendChild(this.element);

    const closeButton = this.element.querySelector(
      "#vocabstream-tooltip-close"
    );

    closeButton.addEventListener("click", () => {
      this.hide();
    });

    const saveButton = this.element.querySelector(
      "#vocabstream-tooltip-save"
    );

    saveButton.addEventListener("click", () => {
      this.saveCurrentWord();
    });
  },

  showLoading(word, sentence, clickedElement) {
    this.create();

    this.currentResult = null;

    const wordElement = this.element.querySelector(
      "#vocabstream-tooltip-word"
    );

    const sentenceElement = this.element.querySelector(
      "#vocabstream-tooltip-sentence"
    );

    const translationElement = this.element.querySelector(
      "#vocabstream-tooltip-translation"
    );

    const meaningElement = this.element.querySelector(
      "#vocabstream-tooltip-meaning"
    );

    const statusElement = this.element.querySelector(
      "#vocabstream-tooltip-status"
    );

    const saveButton = this.element.querySelector(
      "#vocabstream-tooltip-save"
    );

    wordElement.textContent = word;
    sentenceElement.textContent = sentence;

    translationElement.textContent = "";
    meaningElement.textContent = "";

    statusElement.textContent =
      "جاري تحميل الترجمة...";

    saveButton.hidden = true;
    saveButton.disabled = false;
    saveButton.textContent = "⭐ Save";

    this.position(clickedElement);

    this.element.hidden = false;
  },

  async showResult(result) {
    this.create();

    this.currentResult = result;

    const translationElement = this.element.querySelector(
      "#vocabstream-tooltip-translation"
    );

    const meaningElement = this.element.querySelector(
      "#vocabstream-tooltip-meaning"
    );

    const statusElement = this.element.querySelector(
      "#vocabstream-tooltip-status"
    );

    const saveButton = this.element.querySelector(
      "#vocabstream-tooltip-save"
    );

    translationElement.textContent =
      `الترجمة: ${result.translation}`;

    meaningElement.textContent =
      `المعنى: ${result.meaning}`;

    statusElement.textContent =
      "جاري التحقق من حالة الكلمة...";

    saveButton.hidden = true;

    try {
      const checkResult =
        await window.VocabStreamAPI.checkWord(
          result.word
        );

      statusElement.textContent = "";
      saveButton.hidden = false;

      if (checkResult.exists) {
        saveButton.textContent = "✅ Saved";
        saveButton.disabled = true;
      } else {
        saveButton.textContent = "⭐ Save";
        saveButton.disabled = false;
      }
    } catch (error) {
      console.error(
        "VocabStream check word error:",
        error
      );

      statusElement.textContent =
        "تعذر التحقق من حالة الكلمة.";

      saveButton.hidden = false;
      saveButton.textContent = "⭐ Save";
      saveButton.disabled = false;
    }
  },

  async saveCurrentWord() {
    if (!this.currentResult) {
      return;
    }

    const saveButton = this.element.querySelector(
      "#vocabstream-tooltip-save"
    );

    const statusElement = this.element.querySelector(
      "#vocabstream-tooltip-status"
    );

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";

    statusElement.textContent = "";

    try {
      const result =
        await window.VocabStreamAPI.saveWord(
          this.currentResult.word,
          this.currentResult.translation,
          this.currentResult.sentence,
          this.currentResult.meaning
        );

      if (result.alreadySaved) {
        saveButton.textContent = "✅ Saved";
        return;
      }

      saveButton.textContent = "✅ Saved";

      window.VocabStream.interactiveSubtitle.markWordAsSaved(
  this.currentResult.word
);
    } catch (error) {
      console.error(
        "VocabStream save word error:",
        error
      );

      saveButton.textContent = "⭐ Save";
      saveButton.disabled = false;

      statusElement.textContent =
        "تعذر حفظ الكلمة.";
    }
  },

  showError(message) {
    this.create();

    this.currentResult = null;

    const translationElement = this.element.querySelector(
      "#vocabstream-tooltip-translation"
    );

    const meaningElement = this.element.querySelector(
      "#vocabstream-tooltip-meaning"
    );

    const statusElement = this.element.querySelector(
      "#vocabstream-tooltip-status"
    );

    const saveButton = this.element.querySelector(
      "#vocabstream-tooltip-save"
    );

    translationElement.textContent = "";
    meaningElement.textContent = "";

    statusElement.textContent = message;

    saveButton.hidden = true;
  },

  position(clickedElement) {
    const wordPosition =
      clickedElement.getBoundingClientRect();

    this.element.style.left =
      `${wordPosition.left + wordPosition.width / 2}px`;

    this.element.style.top =
      `${wordPosition.bottom + 12}px`;
  },

  hide() {
    if (this.element) {
      this.element.hidden = true;
    }
  }
};