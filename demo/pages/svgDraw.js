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

/* ===== svgDraw.js ===== */
// draw example
var drawBtn = document.getElementById("drawBtn");
var drawExample = document.getElementById("draw-example");
var drawEls = drawExample.querySelectorAll("*");

var draw1 = KUTE.allFromTo(
  drawEls,
  { draw: "0% 0%" },
  { draw: "0% 10%" },
  { duration: 1500, easing: "easingCubicIn", offset: 250 },
);
var draw2 = KUTE.allFromTo(
  drawEls,
  { draw: "0% 10%" },
  { draw: "90% 105%" },
  { duration: 2500, easing: "easingCubicOut", offset: 250 },
);
var draw3 = KUTE.allFromTo(
  drawEls,
  { draw: "90% 105%" },
  { draw: "100% 105%" },
  { duration: 1500, easing: "easingCubicIn", offset: 250 },
);
var draw4 = KUTE.allFromTo(
  drawEls,
  { draw: "0% 0%" },
  { draw: "0% 103%" },
  { duration: 3500, easing: "easingBackOut", offset: 250 },
);
var draw5 = KUTE.allFromTo(
  drawEls,
  { draw: "0% 105%" },
  { draw: "50% 50%" },
  { duration: 2500, easing: "easingExponentialInOut", offset: 250 },
);

try {
  draw1.chain(draw2);
  draw2.chain(draw3);
  draw3.chain(draw4);
  draw4.chain(draw5);
} catch (e) {
  console.error(e + "TweenBase doesn\'t support chain method");
}

drawBtn.addEventListener(
  "click",
  function () {
    !draw1.tweens[0].playing &&
      !draw1.tweens[1].playing &&
      !draw1.tweens[2].playing &&
      !draw1.tweens[3].playing &&
      !draw1.tweens[4].playing &&
      !draw2.tweens[0].playing &&
      !draw2.tweens[1].playing &&
      !draw2.tweens[2].playing &&
      !draw2.tweens[3].playing &&
      !draw2.tweens[4].playing &&
      !draw3.tweens[0].playing &&
      !draw3.tweens[1].playing &&
      !draw3.tweens[2].playing &&
      !draw3.tweens[3].playing &&
      !draw3.tweens[4].playing &&
      !draw4.tweens[0].playing &&
      !draw4.tweens[1].playing &&
      !draw4.tweens[2].playing &&
      !draw4.tweens[3].playing &&
      !draw4.tweens[4].playing &&
      !draw5.tweens[0].playing &&
      !draw5.tweens[1].playing &&
      !draw5.tweens[2].playing &&
      !draw5.tweens[3].playing &&
      !draw5.tweens[4].playing &&
      draw1.start();
  },
  false,
);
