// Appearance: system -> light -> dark, as in the app. No data-theme attribute means "system".
(function () {
  var KEY = "pingsight-theme";
  var NEXT = { system: "light", light: "dark", dark: "system" };
  var root = document.documentElement;
  var button = document.querySelector(".theme-switch");
  if (!button) return;

  function current() {
    return root.dataset.theme || "system";
  }

  function label() {
    var text = button.dataset[current()];
    button.setAttribute("aria-label", text);
    button.title = text;
  }

  button.addEventListener("click", function () {
    var next = NEXT[current()];
    if (next === "system") delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch (e) {
      // Storage can be off (private mode): the choice then lasts for this page only.
    }
    label();
  });
  label();
})();
