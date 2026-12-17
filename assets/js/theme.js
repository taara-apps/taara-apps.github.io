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

  // The new style spreads out from the toggle like a light coming on
  // (or going out), using the browser's view transitions. Browsers without
  // them, and visitors who asked for less motion, just get a soft colour fade.
  function fade(next, btn) {
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) { apply(); return; }
    if (!document.startViewTransition) {
      root.classList.add("theme-fading");
      apply();
      window.setTimeout(function () { root.classList.remove("theme-fading"); }, 350);
      return;
    }
    var r = btn.getBoundingClientRect();
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var t = document.startViewTransition(apply);
    t.ready.then(function () {
      root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + end + "px at " + x + "px " + y + "px)"] },
        { duration: 350, easing: "cubic-bezier(.2,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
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
      fade(next, btn);
    });
  });
})();
