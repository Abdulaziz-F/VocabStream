window.VocabStream = window.VocabStream || {};

window.VocabStream.subtitleProcessor = {
  cleanWord(word) {
    return word
      .replace(/[^\p{L}'-]/gu, "")
      .trim();
  },

  tokenize(text) {
    return text.split(/(\s+)/);
  },

  isWord(token) {
    return /\p{L}/u.test(token);
  }
};