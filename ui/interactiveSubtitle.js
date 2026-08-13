window.VocabStream = window.VocabStream || {};

window.VocabStream.interactiveSubtitle = {
  savedWords: new Set(),

  async loadSavedWords() {
    try {
      const words =
        await window.VocabStreamAPI.getAllWords();

      this.savedWords = new Set(
        words.map((item) =>
          item.word.trim().toLowerCase()
        )
      );

      this.processAllSegments();
    } catch (error) {
      console.error(
        "VocabStream load saved words error:",
        error
      );
    }
  },

  markWordAsSaved(word) {
    const normalizedWord =
      word.trim().toLowerCase();

    this.savedWords.add(normalizedWord);

    document
      .querySelectorAll(".vocabstream-word")
      .forEach((wordElement) => {
        if (
          wordElement.dataset.word === normalizedWord
        ) {
          wordElement.classList.add(
            "vocabstream-saved-word"
          );
        }
      });
  },

  processSegment(segment) {
    const {
      subtitleProcessor
    } = window.VocabStream;

    const originalText =
      segment.textContent.trim();

    if (!originalText) {
      return;
    }

    const previouslyProcessedText =
      segment.dataset.vocabstreamText;

    const alreadyContainsWords =
      segment.querySelector(".vocabstream-word");

    if (
      previouslyProcessedText === originalText &&
      alreadyContainsWords
    ) {
      return;
    }

    segment.dataset.vocabstreamText = originalText;
    segment.classList.add(
      "vocabstream-processed-segment"
    );

    const tokens =
      subtitleProcessor.tokenize(originalText);

    const fragment =
      document.createDocumentFragment();

    tokens.forEach((token) => {
      if (!subtitleProcessor.isWord(token)) {
        fragment.appendChild(
          document.createTextNode(token)
        );

        return;
      }

      const cleanedWord =
        subtitleProcessor.cleanWord(token);

      if (!cleanedWord) {
        fragment.appendChild(
          document.createTextNode(token)
        );

        return;
      }

      const normalizedWord =
        cleanedWord.trim().toLowerCase();

      const wordElement =
        document.createElement("span");

      wordElement.className =
        "vocabstream-word";

      wordElement.textContent = token;
      wordElement.dataset.word = normalizedWord;

      if (
        this.savedWords.has(normalizedWord)
      ) {
        wordElement.classList.add(
          "vocabstream-saved-word"
        );
      }

      fragment.appendChild(wordElement);
    });

    segment.replaceChildren(fragment);
  },

  processAllSegments() {
    const {
      youtubeProvider
    } = window.VocabStream;

    const segments =
      youtubeProvider.getCaptionSegments();

    segments.forEach((segment) => {
      this.processSegment(segment);
    });
  },

  enableClickHandling() {
    document.addEventListener(
      "click",
      (event) => {
        const clickedWord =
          event.target.closest(".vocabstream-word");

        if (!clickedWord) {
          return;
        }

        event.preventDefault();
        event.stopPropagation();

        const subtitleSegment =
          clickedWord.closest(
            ".ytp-caption-segment"
          );

        const selectedWord =
          clickedWord.dataset.word;

        const fullSentence =
          subtitleSegment?.textContent.trim() || "";

        window.VocabStream.tooltip.showLoading(
          selectedWord,
          fullSentence,
          clickedWord
        );

        window.VocabStreamAPI.requestTranslation(
          selectedWord,
          fullSentence
        )
          .then((result) => {
            window.VocabStream.tooltip.showResult(
              result
            );
          })
          .catch((error) => {
            console.error(
              "VocabStream translation error:",
              error
            );

            window.VocabStream.tooltip.showError(
              "تعذر الاتصال بالـ Backend."
            );
          });
      },
      true
    );
  }
};