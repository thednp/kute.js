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

/* ===== colorProperties.js ===== */
/*  COLORS EXAMPLE  */
var colBox = document.getElementById("colBox"),
  colBoxElement = colBox.querySelector(".example-box"),
  colbtn = colBox.querySelector(".btn");

var colTween1 = KUTE.to(colBoxElement, { color: "#9C27B0" }, { duration: 1000 });
var colTween2 = KUTE.to(colBoxElement, { backgroundColor: "#069" }, { duration: 1000 });
var colTween3 = KUTE.to(colBoxElement, { color: "#fff" }, { duration: 1000 });
var colTween4 = KUTE.to(colBoxElement, { backgroundColor: "#9C27B0" }, { duration: 1000 });
var colTween5 = KUTE.to(colBoxElement, { borderColor: "#069" }, { duration: 1000 });
var colTween6 = KUTE.to(colBoxElement, { borderTopColor: "#9C27B0" }, { duration: 1000 });
var colTween7 = KUTE.to(colBoxElement, { borderRightColor: "#9C27B0" }, { duration: 1000 });
var colTween8 = KUTE.to(colBoxElement, { borderBottomColor: "#9C27B0" }, { duration: 1000 });
var colTween9 = KUTE.to(colBoxElement, { borderLeftColor: "#9C27B0" }, { duration: 1000 });
var colTween10 = KUTE.to(
  colBoxElement,
  { outlineColor: "#9C27B0" },
  { duration: 1000, repeat: 1, yoyo: true },
);

try {
  colTween1.chain(colTween2);
  colTween2.chain(colTween3);
  colTween3.chain(colTween4);
  colTween4.chain(colTween5);
  colTween5.chain(colTween6);
  colTween6.chain(colTween7);
  colTween7.chain(colTween8);
  colTween8.chain(colTween9);
  colTween9.chain(colTween10);
} catch (e) {
  console.error(e + ". TweenBase doesn\'t support chain method");
}

colbtn.addEventListener(
  "click",
  function (e) {
    e.preventDefault();
    !colTween1.playing && !colTween2.playing && !colTween3.playing && !colTween4.playing;
    !colTween5.playing && !colTween6.playing && !colTween7.playing && !colTween8.playing;
    !colTween9.playing && !colTween10.playing && colTween1.start();
  },
  false,
);
/*  COLORS EXAMPLE  */
