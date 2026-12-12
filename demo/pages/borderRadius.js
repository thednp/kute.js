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

/* ===== borderRadius.js ===== */
/* RADIUS EXAMPLES */
var radiusBtn = document.getElementById("radiusBtn");
var allRadius = KUTE.to(
  "#allRadius",
  { borderRadius: 80 },
  { duration: 1500, easing: "easingCubicOut", repeat: 1, yoyo: true },
);
var tlRadius = KUTE.to(
  "#tlRadius",
  { borderTopLeftRadius: 150 },
  { duration: 1500, easing: "easingCubicOut", repeat: 1, yoyo: true },
);
var trRadius = KUTE.to(
  "#trRadius",
  { borderTopRightRadius: 150 },
  { duration: 1500, easing: "easingCubicOut", repeat: 1, yoyo: true },
);
var blRadius = KUTE.to(
  "#blRadius",
  { borderBottomLeftRadius: 150 },
  { duration: 1500, easing: "easingCubicOut", repeat: 1, yoyo: true },
);
var brRadius = KUTE.to(
  "#brRadius",
  { borderBottomRightRadius: 150 },
  { duration: 1500, easing: "easingCubicOut", repeat: 1, yoyo: true },
);
radiusBtn.addEventListener(
  "click",
  function () {
    if (!allRadius.playing) {
      allRadius.start();
      tlRadius.start();
      trRadius.start();
      blRadius.start();
      brRadius.start();
    }
  },
  false,
);
/* RADIUS EXAMPLES */
