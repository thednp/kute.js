import KUTE from "../../src/index-extra.js";

globalThis.KUTE = KUTE;

/* ===== scrollProperty.js ===== */
/*  SCROLL EXAMPLE  */
var scrollProperty = document.getElementById("scrollProperty"),
  button = scrollProperty.getElementsByClassName("btn")[0],
  target = scrollProperty.getElementsByClassName("example-item")[0];

button.addEventListener(
  "click",
  function (e) {
    e.preventDefault();
    var scrollTween =
      target.scrollTop !== 0
        ? KUTE.to(target, { scroll: 0 }, { duration: 2000, easing: "easingCircularOut" })
        : KUTE.to(
            target,
            { scroll: target.scrollHeight - target.offsetHeight + 10 },
            { duration: 2000, easing: "easingCircularOut" },
          );
    !scrollTween.playing && scrollTween.start();
  },
  false,
);
/*  SCROLL EXAMPLE  */

// scroll top?
var toTop = document.getElementById("toTop"),
  toTopTween = KUTE.to(window, { scroll: 0 }, { easing: "easingQuarticOut", duration: 1500 });

function topHandler(e) {
  e.preventDefault();
  toTopTween.start();
}
toTop.addEventListener("click", topHandler, false);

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
