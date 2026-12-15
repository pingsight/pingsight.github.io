// Light or dark. Until the visitor picks one, the page follows the system (no data-theme attribute).
(function () {
  var KEY = "pingsight-theme";
  var root = document.documentElement;
  var button = document.querySelector(".theme-switch");
  if (!button) return;
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    return root.dataset.theme || (systemDark.matches ? "dark" : "light");
  }

  function label() {
    var text = button.dataset[current()];
    button.setAttribute("aria-label", text);
    button.title = text;
  }

  button.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {
      // Storage can be off (private mode): the choice then lasts for this page only.
    }
    label();
  });
  systemDark.addEventListener("change", label);
  label();
})();
