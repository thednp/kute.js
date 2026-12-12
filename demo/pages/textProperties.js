import KUTE from "../../src/index-extra.js";

globalThis.KUTE = KUTE;

/* ===== textProperties.js ===== */
/*  TEXT PROPERTIES EXAMPLE  */
var textProperties = document.getElementById("textProperties"),
  heading = textProperties.querySelector("h1"),
  button = textProperties.querySelectorAll(".btn")[0],
  // let's split the heading text by character
  chars = heading.innerHTML.split("");

// wrap the splits into spans and build an object with these spans
heading.innerHTML = "<span>" + chars.join("</span><span>") + "</span>";
var charsObject = heading.getElementsByTagName("SPAN"),
  l = charsObject.length;

// built the tween objects
var tps = KUTE.allFromTo(
  charsObject,
  { fontSize: 50, letterSpacing: 0, color: "#333" },
  { fontSize: 80, letterSpacing: 10, color: "red" },
  { offset: 75, duration: 250, repeat: 1, yoyo: true, repeatDelay: 150, easing: "easingCubicOut" },
);

button.addEventListener(
  "click",
  function (e) {
    e.preventDefault();
    if (!tps.playing()) {
      tps.start();
    }
  },
  false,
);
/*  TEXT PROPERTIES EXAMPLE  */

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
