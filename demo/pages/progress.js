import KUTE from "../../src/index-extra.js";

globalThis.KUTE = KUTE;

/* ===== scripts.js ===== */
// common demo JS
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// toggles utility
var toggles = document.querySelectorAll('[data-function="toggle"]');

function closeToggles(el) {
  el.classList.remove("open");
}

function classToggles(el) {
  el.classList.toggle("open");
}

document.addEventListener(
  "click",
  function (e) {
    if (e && !e.target.classList) {
      return;
    }

    var target =
        e.target.parentNode.tagName === "LI" ||
        (e.target.parentNode.classList && e.target.parentNode.classList.contains("btn-group"))
          ? e.target
          : e.target.parentNode,
      parent = target.parentNode;
    for (var i = 0, l = toggles.length; i < l; i++) {
      if (
        ((parent && parent.tagName === "LI") ||
          (parent && parent.classList && parent.classList.contains("btn-group"))) &&
        toggles[i] === target
      ) {
        classToggles(parent);
      } else {
        closeToggles(toggles[i].parentNode);
      }
    }

    target instanceof Element &&
      target.getAttribute("data-function") &&
      /^#$/.test(target.getAttribute("href")) &&
      e.preventDefault();
  },
  false,
);

/* ===== progress.js ===== */
// invalidate for unsupported browsers
var isIE =
  new RegExp("MSIE ([0-9]{1,}[\.0-9]{0,})").exec(navigator.userAgent) !== null
    ? parseFloat(RegExp.$1)
    : false;
if (isIE && isIE < 9) {
  (function () {
    return;
  })();
} // return if SVG API is not supported

// the range slider
var rangeSlider = document.querySelector('input[type="range"');

// basic morph, only fromTo and allFromTo should work
var morphTween = KUTE.fromTo(
  "#rectangle",
  { path: "#rectangle" },
  { path: "#star" },
  { duration: 2500 /*repeat: Infinity, yoyo: true,*/ },
);

var progressBar = new KUTE.ProgressBar(rangeSlider, morphTween);

document.getElementById("rectangle").addEventListener("click", function () {
  !morphTween.playing && morphTween.start();
});
