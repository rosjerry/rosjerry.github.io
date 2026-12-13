(function () {
  var STORAGE_KEY = "theme";
  var LIGHT = "light";
  var DARK = "dark";
  var THEME_COLOR = { dark: "#11110f", light: "#f3eee6" };

  function storedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) === LIGHT ? LIGHT : DARK;
    } catch (e) {
      return DARK;
    }
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === LIGHT
      ? LIGHT
      : DARK;
  }

  function persistTheme(theme) {
    try {
      if (theme === LIGHT) localStorage.setItem(STORAGE_KEY, LIGHT);
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    if (theme === LIGHT) root.setAttribute("data-theme", LIGHT);
    else root.removeAttribute("data-theme");

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[theme]);

    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        theme === LIGHT ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  applyTheme(storedTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(currentTheme());
    var toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var next = currentTheme() === LIGHT ? DARK : LIGHT;
      persistTheme(next);
      applyTheme(next);
    });
  });
})();
