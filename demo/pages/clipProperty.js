import KUTE from "../../src/index-extra.js";

globalThis.KUTE = KUTE;

/* ===== clipProperty.js ===== */
/*  CLIP EXAMPLE  */
var clipExample = document.getElementById("clip"),
  clipElement = clipExample.querySelector(".example-box"),
  clpbtn = clipExample.querySelector(".btn");

var clp1 = KUTE.to(
  clipElement,
  { clip: [0, 20, 150, 0] },
  { duration: 500, easing: "easingCubicOut" },
);
var clp2 = KUTE.to(
  clipElement,
  { clip: [0, 150, 150, 130] },
  { duration: 600, easing: "easingCubicOut" },
);
var clp3 = KUTE.to(
  clipElement,
  { clip: [0, 150, 20, 0] },
  { duration: 800, easing: "easingCubicOut" },
);
var clp4 = KUTE.to(
  clipElement,
  { clip: [0, 150, 150, 0] },
  { duration: 1200, easing: "easingExponentialInOut" },
);

//chain some clps
try {
  clp1.chain(clp2);
  clp2.chain(clp3);
  clp3.chain(clp4);
} catch (e) {
  console.error(e + ". TweenBase doesn\'t support chain method");
}

clpbtn.addEventListener(
  "click",
  function (e) {
    e.preventDefault();
    !clp1.playing && !clp2.playing && !clp3.playing && !clp4.playing && clp1.start();
  },
  false,
);
/*  CLIP EXAMPLE  */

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
