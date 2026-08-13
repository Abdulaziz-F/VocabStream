window.VocabStream = window.VocabStream || {};

window.VocabStream.youtubeProvider = {
  getCaptionSegments() {
    return document.querySelectorAll(".ytp-caption-segment");
  }
};