(function () {
  "use strict";

  var form = document.getElementById("gate-form");
  var input = document.getElementById("code");
  var hint = document.getElementById("hint");
  var gate = document.getElementById("gate");
  var reveal = document.getElementById("reveal");

  // Порядок подсказок — именно 2 → 1 → 3 (как ты просил)
  var hints = [
    "What the guardian of the ruins possesses.",
    "* Ice on the Ice Palace boss? Don't...",
    "Where there’s ice, there is…"
  ];

  var hintIndex = 0;

  function showHint(text) {
    hint.classList.remove("show");
    void hint.offsetWidth;
    hint.textContent = text;
    hint.classList.add("show");
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var word = normalize(input.value);

    // Верный ответ: fire, FIRE, fIrE, "f i r e" и т.п.
    if (word === "fire") {
      gate.classList.add("hidden");
      reveal.classList.remove("hidden");
      return;
    }

    // Слова вроде Fireshock / fireball — отдельная подсказка
    if (word.indexOf("fire") !== -1) {
      showHint("To be more precise?");
      input.value = "";
      input.focus();
      return;
    }

    // Обычные подсказки по порядку
    showHint(hints[Math.min(hintIndex, hints.length - 1)]);
    if (hintIndex < hints.length - 1) hintIndex++;

    input.value = "";
    input.focus();
  });
})();
