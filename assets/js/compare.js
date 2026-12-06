// Drag-to-compare for the lyrics screenshots. Without JavaScript the
// original screenshot simply shows.
(function () {
  document.querySelectorAll("[data-compare]").forEach(function (fig) {
    var stage = fig.querySelector(".compare-stage");
    var range = fig.querySelector("input[type=range]");
    if (!stage || !range) return;
    fig.classList.add("is-live");
    function set() { stage.style.setProperty("--pos", range.value + "%"); }
    range.addEventListener("input", set);
    set();
  });
})();
