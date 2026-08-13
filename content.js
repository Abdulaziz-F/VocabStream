console.log(
  "✅ VocabStream extension is running!"
);

const {
  interactiveSubtitle
} = window.VocabStream;

interactiveSubtitle.enableClickHandling();

// ✅ حمّل الكلمات المحفوظة من قاعدة البيانات
interactiveSubtitle.loadSavedWords();

function processYouTubeSubtitles() {
  interactiveSubtitle.processAllSegments();
}

const observer = new MutationObserver(() => {
  processYouTubeSubtitles();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true
});

setInterval(
  processYouTubeSubtitles,
  500
);