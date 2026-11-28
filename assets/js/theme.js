// Light/dark style. Follows the system until the visitor picks one with the toggle.
(function () {
  var KEY = "taara-theme";
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function current() {
    var s = stored();
    if (s === "light" || s === "dark") return s;
    return mq && mq.matches ? "dark" : "light";
  }
  function apply() {
    var theme = current();
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      var label = theme === "dark" ? "Switch to light style" : "Switch to dark style";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  apply();

  if (mq) {
    var onChange = function () { if (!stored()) apply(); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.hidden = false;
    apply();
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply();
    });
  });
})();
