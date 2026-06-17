(function () {
  var storageKey = "kudokit-theme";
  var mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-theme-choice]"));
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function getStoredTheme() {
    var value;

    try {
      value = localStorage.getItem(storageKey);
    } catch (error) {
      value = "auto";
    }

    return value === "light" || value === "dark" || value === "auto" ? value : "auto";
  }

  function resolveTheme(mode) {
    return mode === "auto" ? (mediaQuery.matches ? "dark" : "light") : mode;
  }

  function applyTheme(mode) {
    var resolved = resolveTheme(mode);
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.resolvedTheme = resolved;

    if (themeMeta) {
      themeMeta.setAttribute("content", resolved === "dark" ? "#111111" : "#FC4C02");
    }

    buttons.forEach(function (button) {
      var isSelected = button.dataset.themeChoice === mode;
      button.setAttribute("aria-pressed", String(isSelected));
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var mode = button.dataset.themeChoice;

      try {
        localStorage.setItem(storageKey, mode);
      } catch (error) {
        // Ignore storage failures and still apply the selected theme for this page view.
      }

      applyTheme(mode);
    });
  });

  function handleSystemThemeChange() {
    if (getStoredTheme() === "auto") {
      applyTheme("auto");
    }
  }

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", handleSystemThemeChange);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handleSystemThemeChange);
  }

  applyTheme(getStoredTheme());
})();
