/*!
 * KUTE.js Standard v2.2.6 (http://thednp.github.io/kute.js)
 * Copyright 2015-2026 © thednp
 * Licensed under MIT (https://github.com/thednp/kute.js/blob/master/LICENSE)
 */
var KUTE = (function () {
  // \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
  function _typeof(o) {
    "@babel/helpers - typeof";
    return (
      (_typeof =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
          ? function (o) {
              return typeof o;
            }
          : function (o) {
              return o &&
                "function" == typeof Symbol &&
                o.constructor === Symbol &&
                o !== Symbol.prototype
                ? "symbol"
                : typeof o;
            }),
      _typeof(o)
    );
  }
  // \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
  function toPrimitive(t, e) {
    if ("object" != _typeof(t) || !t) return t;
    var r;
    if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
      var i = r.call(t, e || "default");
      if ("object" != _typeof(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === e ? String : Number)(t);
  }
  // \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
  function toPropertyKey(t) {
    var i = toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
  }
  // \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
  function _defineProperty(e, r, t) {
    return (
      (r = toPropertyKey(r)) in e
        ? Object.defineProperty(e, r, {
            value: t,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (e[r] = t),
      e
    );
  }
  // node_modules/.pnpm/@thednp+bezier-easing@1.1.0/node_modules/@thednp/bezier-easing/dist/index.mjs
  var _Class$2 = class CubicBezier {
    /**
     * @constructor
     * @param x1 - first point horizontal position
     * @param y1 - first point vertical position
     * @param x2 - second point horizontal position
     * @param y2 - second point vertical position
     * @param functionName - an optional function name
     * @returns a new CubicBezier easing function
     */
    constructor(x1, y1, x2, y2, functionName) {
      _defineProperty(this, "cx", void 0);
      _defineProperty(this, "bx", void 0);
      _defineProperty(this, "ax", void 0);
      _defineProperty(this, "cy", void 0);
      _defineProperty(this, "by", void 0);
      _defineProperty(this, "ay", void 0);
      const p1x = x1 || 0;
      const p1y = y1 || 0;
      const p2x = x2 || 1;
      const p2y = y2 || 1;
      const isNumber = (n) => typeof n === "number";
      const allNumbers = [x1, y1, x2, y2].every(isNumber);
      const name = functionName
        ? functionName
        : allNumbers
          ? `cubic-bezier(${[p1x, p1y, p2x, p2y].join(",")})`
          : "linear";
      this.cx = 3 * p1x;
      this.bx = 3 * (p2x - p1x) - this.cx;
      this.ax = 1 - this.cx - this.bx;
      this.cy = 3 * p1y;
      this.by = 3 * (p2y - p1y) - this.cy;
      this.ay = 1 - this.cy - this.by;
      const BezierEasing = (t) => this.sampleCurveY(this.solveCurveX(t));
      Object.defineProperty(BezierEasing, "name", { writable: true });
      BezierEasing.name = name;
      return BezierEasing;
    }
    /**
     * @param t - progress [0-1]
     * @return - sampled X value
     */
    sampleCurveX(t) {
      return ((this.ax * t + this.bx) * t + this.cx) * t;
    }
    /**
     * @param t - progress [0-1]
     * @return - sampled Y value
     */
    sampleCurveY(t) {
      return ((this.ay * t + this.by) * t + this.cy) * t;
    }
    /**
     * @param t - progress [0-1]
     * @return - sampled curve derivative X value
     */
    sampleCurveDerivativeX(t) {
      return (3 * this.ax * t + 2 * this.bx) * t + this.cx;
    }
    /**
     * @param x - progress [0-1]
     * @return - solved curve X value
     */
    solveCurveX(x) {
      const epsilon = 1e-6;
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t2 = x;
      let x2 = 0;
      let d2 = 0;
      for (let i = 0; i < 8; i += 1) {
        x2 = this.sampleCurveX(t2) - x;
        if (Math.abs(x2) < epsilon) return t2;
        d2 = this.sampleCurveDerivativeX(t2);
        if (Math.abs(d2) < epsilon) break;
        t2 -= x2 / d2;
      }
      let t0 = 0;
      let t1 = 1;
      t2 = x;
      while (t0 < t1) {
        x2 = this.sampleCurveX(t2);
        if (Math.abs(x2 - x) < epsilon) return t2;
        if (x > x2) t0 = t2;
        else t1 = t2;
        t2 = (t1 - t0) * 0.5 + t0;
      }
      return t2;
    }
  };
  /**
   * Creates cubic-bezier easing functions for animation engines.
   *
   * @see http://svn.webkit.org/repository/webkit/trunk/Source/WebCore/platform/graphics/UnitBezier.h
   *
   * @class
   */
  var CubicBezier = (_defineProperty(_Class$2, "version", "1.1.0"), _Class$2);
  // src/objects/kute.js
  /**
   * The KUTE.js Execution Context
   */
  const KEC = {};
  // src/objects/tweens.js
  const Tweens = [];
  // src/objects/globalObject.js
  let gl0bal;
  if (typeof globalThis !== "undefined") gl0bal = globalThis;
  else if (typeof window !== "undefined") gl0bal = globalThis.self;
  else gl0bal = {};
  const globalObject = gl0bal;
  // src/objects/interpolate.js
  const interpolate = {};
  // src/objects/onStart.js
  const onStart = {};
  // src/util/now.js
  let performanceNow = () => performance.now();
  if (typeof window === "undefined") performanceNow = () => /* @__PURE__ */ new Date().getTime();
  const now = performanceNow;
  // src/core/render.js
  const Time = {};
  Time.now = now;
  let Tick = 0;
  /**
   * @param {number | Date} time
   */
  const Ticker = (time) => {
    let i = 0;
    while (i < Tweens.length)
      if (Tweens[i].update(time)) i += 1;
      else Tweens.splice(i, 1);
    Tick = requestAnimationFrame(Ticker);
  };
  function stop() {
    setTimeout(() => {
      if (!Tweens.length && Tick) {
        cancelAnimationFrame(Tick);
        Tick = null;
        Object.keys(onStart).forEach((obj) => {
          if (typeof onStart[obj] === "function") {
            if (KEC[obj]) delete KEC[obj];
          } else
            Object.keys(onStart[obj]).forEach((prop) => {
              if (KEC[prop]) delete KEC[prop];
            });
        });
        Object.keys(interpolate).forEach((i) => {
          if (KEC[i]) delete KEC[i];
        });
      }
    }, 64);
  }
  const Render = {
    Tick,
    Ticker,
    Tweens,
    Time,
  };
  Object.keys(Render).forEach((blob) => {
    if (!KEC[blob]) KEC[blob] = blob === "Time" ? Time.now : Render[blob];
  });
  globalObject._KUTE = KEC;
  // src/objects/supportedProperties.js
  const supportedProperties = {};
  // src/objects/defaultValues.js
  const defaultValues = {};
  // src/objects/defaultOptions.js
  const defaultOptions$1 = {
    duration: 700,
    delay: 0,
    easing: "linear",
    repeat: 0,
    repeatDelay: 0,
    yoyo: false,
    resetStart: false,
    offset: 0,
  };
  // src/objects/prepareProperty.js
  const prepareProperty = {};
  // src/objects/prepareStart.js
  const prepareStart = {};
  // src/objects/crossCheck.js
  const crossCheck = {};
  // src/objects/onComplete.js
  const onComplete = {};
  // src/objects/linkProperty.js
  const linkProperty = {};
  // src/objects/objects.js
  const Objects = {
    supportedProperties,
    defaultValues,
    defaultOptions: defaultOptions$1,
    prepareProperty,
    prepareStart,
    crossCheck,
    onStart,
    onComplete,
    linkProperty,
  };
  // src/objects/util.js
  const Util = {};
  // src/core/add.js
  /**
   * KUTE.add(Tween)
   *
   * @param {import("../../types/index.d.ts").Tween} tw a new tween to add
   */
  const add$1 = (tw) => Tweens.push(tw);
  // src/core/remove.js
  /**
   * KUTE.remove(Tween)
   *
   * @param {import("../../types/index.d.ts").Tween} tw a new tween to add
   */
  const remove = (tw) => {
    const i = Tweens.indexOf(tw);
    if (i !== -1) Tweens.splice(i, 1);
  };
  // src/core/getAll.js
  /**
   * KUTE.add(Tween)
   *
   * @return {import("../../types/index.d.ts").Tween[]} tw a new tween to add
   */
  const getAll = () => Tweens;
  // src/core/removeAll.js
  /**
   * KUTE.removeAll()
   */
  const removeAll = () => {
    Tweens.length = 0;
  };
  // src/core/linkInterpolation.js
  /**
   * linkInterpolation
   * @this {import("../../types/index.d.ts").Tween}
   */
  function linkInterpolation() {
    Object.keys(linkProperty).forEach((component) => {
      const componentLink = linkProperty[component];
      const componentProps = supportedProperties[component];
      Object.keys(componentLink).forEach((fnObj) => {
        if (
          typeof componentLink[fnObj] === "function" &&
          Object.keys(this.valuesEnd).some(
            (i) =>
              (componentProps && componentProps.includes(i)) ||
              (i === "attr" &&
                Object.keys(this.valuesEnd[i]).some(
                  (j) => componentProps && componentProps.includes(j),
                )),
          )
        ) {
          if (!KEC[fnObj]) KEC[fnObj] = componentLink[fnObj];
        } else
          Object.keys(this.valuesEnd).forEach((prop) => {
            const propObject = this.valuesEnd[prop];
            if (propObject instanceof Object)
              Object.keys(propObject).forEach((i) => {
                if (typeof componentLink[i] === "function") {
                  if (!KEC[i]) KEC[i] = componentLink[i];
                } else
                  Object.keys(componentLink[fnObj]).forEach((j) => {
                    if (componentLink[i] && typeof componentLink[i][j] === "function") {
                      if (!KEC[j]) KEC[j] = componentLink[i][j];
                    }
                  });
              });
          });
      });
    });
  }
  // src/core/internals.js
  const internals = {
    add: add$1,
    remove,
    getAll,
    removeAll,
    stop,
    linkInterpolation,
  };
  // src/process/getInlineStyle.js
  /**
   * getInlineStyle
   * Returns the transform style for element from
   * cssText. Used by for the `.to()` static method.
   *
   * @param {Element} el target element
   * @returns {object}
   */
  function getInlineStyle(el) {
    if (!el.style) return false;
    const css = el.style.cssText.replace(/\s/g, "").split(";");
    const transformObject = {};
    const arrayFn = ["translate3d", "translate", "scale3d", "skew"];
    css.forEach((cs) => {
      if (/transform/i.test(cs))
        cs.split(":")[1]
          .split(")")
          .forEach((tpi) => {
            const tpv = tpi.split("(");
            const tp = tpv[0];
            const tv = tpv[1];
            if (!/matrix/.test(tp)) transformObject[tp] = arrayFn.includes(tp) ? tv.split(",") : tv;
          });
    });
    return transformObject;
  }
  // src/process/getStyleForProperty.js
  /**
   * getStyleForProperty
   *
   * Returns the computed style property for element for .to() method.
   * Used by for the `.to()` static method.
   *
   * @param {Element} elem
   * @param {string} propertyName
   * @returns {string}
   */
  function getStyleForProperty(elem, propertyName) {
    let result = defaultValues[propertyName];
    const styleAttribute = elem.style;
    const computedStyle = getComputedStyle(elem) || elem.currentStyle;
    const styleValue =
      styleAttribute[propertyName] && !/auto|initial|none|unset/.test(styleAttribute[propertyName])
        ? styleAttribute[propertyName]
        : computedStyle[propertyName];
    if (
      propertyName !== "transform" &&
      (propertyName in computedStyle || propertyName in styleAttribute)
    )
      result = styleValue;
    return result;
  }
  // src/process/prepareObject.js
  /**
   * prepareObject
   *
   * Returns all processed valuesStart / valuesEnd.
   *
   * @param {Element} obj the values start/end object
   * @param {string} fn toggles between the two
   */
  function prepareObject(obj, fn) {
    const propertiesObject = fn === "start" ? this.valuesStart : this.valuesEnd;
    Object.keys(prepareProperty).forEach((component) => {
      const prepareComponent = prepareProperty[component];
      const supportComponent = supportedProperties[component];
      Object.keys(prepareComponent).forEach((tweenCategory) => {
        const transformObject = {};
        Object.keys(obj).forEach((tweenProp) => {
          if (defaultValues[tweenProp] && prepareComponent[tweenProp])
            propertiesObject[tweenProp] = prepareComponent[tweenProp].call(
              this,
              tweenProp,
              obj[tweenProp],
            );
          else if (
            !defaultValues[tweenCategory] &&
            tweenCategory === "transform" &&
            supportComponent.includes(tweenProp)
          )
            transformObject[tweenProp] = obj[tweenProp];
          else if (!defaultValues[tweenProp] && tweenProp === "transform")
            propertiesObject[tweenProp] = obj[tweenProp];
          else if (
            !defaultValues[tweenCategory] &&
            supportComponent &&
            supportComponent.includes(tweenProp)
          )
            propertiesObject[tweenProp] = prepareComponent[tweenCategory].call(
              this,
              tweenProp,
              obj[tweenProp],
            );
        });
        if (Object.keys(transformObject).length)
          propertiesObject[tweenCategory] = prepareComponent[tweenCategory].call(
            this,
            tweenCategory,
            transformObject,
          );
      });
    });
  }
  // src/process/getStartValues.js
  /**
   * getStartValues
   *
   * Returns the start values for to() method.
   * Used by for the `.to()` static method.
   *
   * @this {import("../../types/index.d.ts").Tween} the tween instance
   */
  function getStartValues() {
    const startValues = {};
    const currentStyle = getInlineStyle(this.element);
    Object.keys(this.valuesStart).forEach((tweenProp) => {
      Object.keys(prepareStart).forEach((component) => {
        const componentStart = prepareStart[component];
        Object.keys(componentStart).forEach((tweenCategory) => {
          if (tweenCategory === tweenProp && componentStart[tweenProp])
            startValues[tweenProp] = componentStart[tweenCategory].call(
              this,
              tweenProp,
              this.valuesStart[tweenProp],
            );
          else if (
            supportedProperties[component] &&
            supportedProperties[component].includes(tweenProp)
          )
            startValues[tweenProp] = componentStart[tweenCategory].call(
              this,
              tweenProp,
              this.valuesStart[tweenProp],
            );
        });
      });
    });
    Object.keys(currentStyle).forEach((current) => {
      if (!(current in this.valuesStart))
        startValues[current] = currentStyle[current] || defaultValues[current];
    });
    this.valuesStart = {};
    prepareObject.call(this, startValues, "start");
  }
  // src/process/process.js
  var process_default = {
    getInlineStyle,
    getStyleForProperty,
    getStartValues,
    prepareObject,
  };
  // src/objects/connect.js
  const connect = {};
  /** @type {KUTE.TweenBase | KUTE.Tween | KUTE.TweenExtra} */
  connect.tween = null;
  connect.processEasing = null;
  // src/easing/easing-bezier.js
  const Easing = {
    linear: new CubicBezier(0, 0, 1, 1, "linear"),
    easingSinusoidalIn: new CubicBezier(0.47, 0, 0.745, 0.715, "easingSinusoidalIn"),
    easingSinusoidalOut: new CubicBezier(0.39, 0.575, 0.565, 1, "easingSinusoidalOut"),
    easingSinusoidalInOut: new CubicBezier(0.445, 0.05, 0.55, 0.95, "easingSinusoidalInOut"),
    easingQuadraticIn: new CubicBezier(0.55, 0.085, 0.68, 0.53, "easingQuadraticIn"),
    easingQuadraticOut: new CubicBezier(0.25, 0.46, 0.45, 0.94, "easingQuadraticOut"),
    easingQuadraticInOut: new CubicBezier(0.455, 0.03, 0.515, 0.955, "easingQuadraticInOut"),
    easingCubicIn: new CubicBezier(0.55, 0.055, 0.675, 0.19, "easingCubicIn"),
    easingCubicOut: new CubicBezier(0.215, 0.61, 0.355, 1, "easingCubicOut"),
    easingCubicInOut: new CubicBezier(0.645, 0.045, 0.355, 1, "easingCubicInOut"),
    easingQuarticIn: new CubicBezier(0.895, 0.03, 0.685, 0.22, "easingQuarticIn"),
    easingQuarticOut: new CubicBezier(0.165, 0.84, 0.44, 1, "easingQuarticOut"),
    easingQuarticInOut: new CubicBezier(0.77, 0, 0.175, 1, "easingQuarticInOut"),
    easingQuinticIn: new CubicBezier(0.755, 0.05, 0.855, 0.06, "easingQuinticIn"),
    easingQuinticOut: new CubicBezier(0.23, 1, 0.32, 1, "easingQuinticOut"),
    easingQuinticInOut: new CubicBezier(0.86, 0, 0.07, 1, "easingQuinticInOut"),
    easingExponentialIn: new CubicBezier(0.95, 0.05, 0.795, 0.035, "easingExponentialIn"),
    easingExponentialOut: new CubicBezier(0.19, 1, 0.22, 1, "easingExponentialOut"),
    easingExponentialInOut: new CubicBezier(1, 0, 0, 1, "easingExponentialInOut"),
    easingCircularIn: new CubicBezier(0.6, 0.04, 0.98, 0.335, "easingCircularIn"),
    easingCircularOut: new CubicBezier(0.075, 0.82, 0.165, 1, "easingCircularOut"),
    easingCircularInOut: new CubicBezier(0.785, 0.135, 0.15, 0.86, "easingCircularInOut"),
    easingBackIn: new CubicBezier(0.6, -0.28, 0.735, 0.045, "easingBackIn"),
    easingBackOut: new CubicBezier(0.175, 0.885, 0.32, 1.275, "easingBackOut"),
    easingBackInOut: new CubicBezier(0.68, -0.55, 0.265, 1.55, "easingBackInOut"),
  };
  /**
   * Returns a valid `easingFunction`.
   *
   * @param {import("../../types/index.d.ts").easingFunction | string} fn function name or constructor name
   * @returns {import("../../types/index.d.ts").easingFunction} a valid easingfunction
   */
  function processBezierEasing(fn) {
    if (typeof fn === "function") return fn;
    if (typeof Easing[fn] === "function") return Easing[fn];
    if (/bezier/.test(fn)) {
      const bz = fn.replace(/bezier|\s|\(|\)/g, "").split(",");
      return new CubicBezier(bz[0] * 1, bz[1] * 1, bz[2] * 1, bz[3] * 1);
    }
    return Easing.linear;
  }
  connect.processEasing = processBezierEasing;
  // src/util/selector.js
  /**
   * selector
   *
   * A selector utility for KUTE.js.
   *
   * @param {import("../../types/index.d.ts").selectorType} el target(s) or string selector
   * @param {boolean | number} multi when true returns an array/collection of elements
   * @returns {Element | Element[] | null}
   */
  function selector(el, multi) {
    try {
      let requestedElem;
      let itemsArray;
      if (multi) {
        itemsArray = el instanceof Array && el.every((x) => x instanceof Element);
        requestedElem =
          el instanceof HTMLCollection || el instanceof NodeList || itemsArray
            ? el
            : document.querySelectorAll(el);
      } else
        requestedElem = el instanceof Element || el === window ? el : document.querySelector(el);
      return requestedElem;
    } catch (e) {
      throw TypeError(`KUTE.js - Element(s) not found: ${String(el)}.\n`, String(e));
    }
  }
  // src/core/queueStart.js
  function queueStart() {
    Object.keys(onStart).forEach((obj) => {
      if (typeof onStart[obj] === "function") onStart[obj].call(this, obj);
      else
        Object.keys(onStart[obj]).forEach((prop) => {
          onStart[obj][prop].call(this, prop);
        });
    });
    linkInterpolation.call(this);
  }
  // src/tween/tweenBase.js
  /**
   * The `TweenBase` constructor creates a new `Tween` object
   * for a single `HTMLElement` and returns it.
   *
   * `TweenBase` is meant to be used with pre-processed values.
   */
  var TweenBase = class {
    /**
     * @param {Element} targetElement the target element
     * @param {import("../../types/index.d.ts").tweenProps} startObject the start values
     * @param {import("../../types/index.d.ts").tweenProps} endObject the end values
     * @param {import("../../types/index.d.ts").tweenOptions} opsObject the end values
     * @returns {TweenBase} the resulting Tween object
     */
    constructor(targetElement, startObject, endObject, opsObject) {
      this.element = targetElement;
      /** @type {boolean} */
      this.playing = false;
      /** @type {number?} */
      this._startTime = null;
      /** @type {boolean} */
      this._startFired = false;
      this.valuesEnd = endObject;
      this.valuesStart = startObject;
      const options = opsObject || {};
      this._resetStart = options.resetStart || 0;
      /** @type {KUTE.easingOption} */
      this._easing =
        typeof options.easing === "function"
          ? options.easing
          : connect.processEasing(options.easing);
      /** @type {number} */
      this._duration = options.duration || defaultOptions$1.duration;
      /** @type {number} */
      this._delay = options.delay || defaultOptions$1.delay;
      Object.keys(options).forEach((op) => {
        const internalOption = `_${op}`;
        if (!(internalOption in this)) this[internalOption] = options[op];
      });
      const easingFnName = this._easing.name;
      if (!onStart[easingFnName])
        onStart[easingFnName] = function easingFn(prop) {
          if (!KEC[prop] && prop === this._easing.name) KEC[prop] = this._easing;
        };
      return this;
    }
    /**
     * Starts tweening
     * @param {number?} time the tween start time
     * @returns {TweenBase} this instance
     */
    start(time) {
      add$1(this);
      this.playing = true;
      this._startTime = typeof time !== "undefined" ? time : KEC.Time();
      this._startTime += this._delay;
      if (!this._startFired) {
        if (this._onStart) this._onStart.call(this);
        queueStart.call(this);
        this._startFired = true;
      }
      if (!Tick) Ticker();
      return this;
    }
    /**
     * Stops tweening
     * @returns {TweenBase} this instance
     */
    stop() {
      if (this.playing) {
        remove(this);
        this.playing = false;
        if (this._onStop) this._onStop.call(this);
        this.close();
      }
      return this;
    }
    /**
     * Trigger internal completion callbacks.
     */
    close() {
      Object.keys(onComplete).forEach((component) => {
        Object.keys(onComplete[component]).forEach((toClose) => {
          onComplete[component][toClose].call(this, toClose);
        });
      });
      this._startFired = false;
      stop.call(this);
    }
    /**
     * Schedule another tween instance to start once this one completes.
     * @param {import("../../types/index.d.ts").chainOption} args the tween animation start time
     * @returns {TweenBase} this instance
     */
    chain(args) {
      this._chain = [];
      this._chain = args.length ? args : this._chain.concat(args);
      return this;
    }
    /**
     * Stop tweening the chained tween instances.
     */
    stopChainedTweens() {
      if (this._chain && this._chain.length) this._chain.forEach((tw) => tw.stop());
    }
    /**
     * Update the tween on each tick.
     * @param {number} time the tick time
     * @returns {boolean} this instance
     */
    update(time) {
      const T = time !== void 0 ? time : KEC.Time();
      let elapsed;
      if (T < this._startTime && this.playing) return true;
      elapsed = (T - this._startTime) / this._duration;
      elapsed = this._duration === 0 || elapsed > 1 ? 1 : elapsed;
      const progress = this._easing(elapsed);
      Object.keys(this.valuesEnd).forEach((tweenProp) => {
        KEC[tweenProp](
          this.element,
          this.valuesStart[tweenProp],
          this.valuesEnd[tweenProp],
          progress,
        );
      });
      if (this._onUpdate) this._onUpdate.call(this);
      if (elapsed === 1) {
        if (this._onComplete) this._onComplete.call(this);
        this.playing = false;
        this.close();
        if (this._chain !== void 0 && this._chain.length) this._chain.map((tw) => tw.start());
        return false;
      }
      return true;
    }
  };
  connect.tween = TweenBase;
  // src/tween/tween.js
  /**
   * The `KUTE.Tween()` constructor creates a new `Tween` object
   * for a single `HTMLElement` and returns it.
   *
   * This constructor adds additional functionality and is the default
   * Tween object constructor in KUTE.js.
   */
  var Tween = class extends TweenBase {
    /**
     * @param {import("../../types/index.d.ts").tweenParams} args (*target*, *startValues*, *endValues*, *options*)
     * @returns {Tween} the resulting Tween object
     */
    constructor(...args) {
      super(...args);
      this.valuesStart = {};
      this.valuesEnd = {};
      const [startObject, endObject, options] = args.slice(1);
      prepareObject.call(this, endObject, "end");
      if (this._resetStart) this.valuesStart = startObject;
      else prepareObject.call(this, startObject, "start");
      if (!this._resetStart)
        Object.keys(crossCheck).forEach((component) => {
          Object.keys(crossCheck[component]).forEach((checkProp) => {
            crossCheck[component][checkProp].call(this, checkProp);
          });
        });
      /** @type {boolean} */
      this.paused = false;
      /** @type {number?} */
      this._pauseTime = null;
      /** @type {number?} */
      this._repeat = options.repeat || defaultOptions$1.repeat;
      /** @type {number?} */
      this._repeatDelay = options.repeatDelay || defaultOptions$1.repeatDelay;
      /** @type {number?} */
      this._repeatOption = this._repeat;
      /** @type {KUTE.tweenProps} */
      this.valuesRepeat = {};
      /** @type {boolean} */
      this._yoyo = options.yoyo || defaultOptions$1.yoyo;
      /** @type {boolean} */
      this._reversed = false;
      return this;
    }
    /**
     * Starts tweening, extended method
     * @param {number?} time the tween start time
     * @returns {Tween} this instance
     */
    start(time) {
      if (this._resetStart) {
        this.valuesStart = this._resetStart;
        getStartValues.call(this);
        Object.keys(crossCheck).forEach((component) => {
          Object.keys(crossCheck[component]).forEach((checkProp) => {
            crossCheck[component][checkProp].call(this, checkProp);
          });
        });
      }
      this.paused = false;
      if (this._yoyo)
        Object.keys(this.valuesEnd).forEach((endProp) => {
          this.valuesRepeat[endProp] = this.valuesStart[endProp];
        });
      super.start(time);
      return this;
    }
    /**
     * Stops tweening, extended method
     * @returns {Tween} this instance
     */
    stop() {
      super.stop();
      if (!this.paused && this.playing) {
        this.paused = false;
        this.stopChainedTweens();
      }
      return this;
    }
    /**
     * Trigger internal completion callbacks.
     */
    close() {
      super.close();
      if (this._repeatOption > 0) this._repeat = this._repeatOption;
      if (this._yoyo && this._reversed === true) {
        this.reverse();
        this._reversed = false;
      }
      return this;
    }
    /**
     * Resume tweening
     * @returns {Tween} this instance
     */
    resume() {
      if (this.paused && this.playing) {
        this.paused = false;
        if (this._onResume !== void 0) this._onResume.call(this);
        queueStart.call(this);
        this._startTime += KEC.Time() - this._pauseTime;
        add$1(this);
        if (!Tick) Ticker();
      }
      return this;
    }
    /**
     * Pause tweening
     * @returns {Tween} this instance
     */
    pause() {
      if (!this.paused && this.playing) {
        remove(this);
        this.paused = true;
        this._pauseTime = KEC.Time();
        if (this._onPause !== void 0) this._onPause.call(this);
      }
      return this;
    }
    /**
     * Reverses start values with end values
     */
    reverse() {
      Object.keys(this.valuesEnd).forEach((reverseProp) => {
        const tmp = this.valuesRepeat[reverseProp];
        this.valuesRepeat[reverseProp] = this.valuesEnd[reverseProp];
        this.valuesEnd[reverseProp] = tmp;
        this.valuesStart[reverseProp] = this.valuesRepeat[reverseProp];
      });
    }
    /**
     * Update the tween on each tick.
     * @param {number} time the tick time
     * @returns {boolean} this instance
     */
    update(time) {
      const T = time !== void 0 ? time : KEC.Time();
      let elapsed;
      if (T < this._startTime && this.playing) return true;
      elapsed = (T - this._startTime) / this._duration;
      elapsed = this._duration === 0 || elapsed > 1 ? 1 : elapsed;
      const progress = this._easing(elapsed);
      Object.keys(this.valuesEnd).forEach((tweenProp) => {
        KEC[tweenProp](
          this.element,
          this.valuesStart[tweenProp],
          this.valuesEnd[tweenProp],
          progress,
        );
      });
      if (this._onUpdate) this._onUpdate.call(this);
      if (elapsed === 1) {
        if (this._repeat > 0) {
          if (Number.isFinite(this._repeat)) this._repeat -= 1;
          this._startTime = T;
          if (Number.isFinite(this._repeat) && this._yoyo && !this._reversed)
            this._startTime += this._repeatDelay;
          if (this._yoyo) {
            this._reversed = !this._reversed;
            this.reverse();
          }
          return true;
        }
        if (this._onComplete) this._onComplete.call(this);
        this.playing = false;
        this.close();
        if (this._chain !== void 0 && this._chain.length) this._chain.forEach((tw) => tw.start());
        return false;
      }
      return true;
    }
  };
  connect.tween = Tween;
  // src/tween/tweenCollection.js
  /**
   * The static method creates a new `Tween` object for each `HTMLElement`
   * from and `Array`, `HTMLCollection` or `NodeList`.
   */
  var TweenCollection = class TweenCollection {
    /**
     * @param {Element[] | HTMLCollection | NodeList} els target elements
     * @param {import("../../types/index.d.ts").tweenProps} vS the start values
     * @param {import("../../types/index.d.ts").tweenProps} vE the end values
     * @param {import("../../types/index.d.ts").tweenOptions} Options tween options
     * @returns {TweenCollection} the Tween object collection
     */
    constructor(els, vS, vE, Options) {
      const TweenConstructor = connect.tween;
      /** @type {KUTE.twCollection[]} */
      this.tweens = [];
      const Ops = Options || {};
      /** @type {number?} */
      Ops.delay = Ops.delay || defaultOptions$1.delay;
      const options = [];
      Array.from(els).forEach((el, i) => {
        options[i] = Ops || {};
        options[i].delay = i > 0 ? Ops.delay + (Ops.offset || defaultOptions$1.offset) : Ops.delay;
        if (el instanceof Element) this.tweens.push(new TweenConstructor(el, vS, vE, options[i]));
        else throw Error(`KUTE - ${String(el)} is not instanceof Element`);
      });
      /** @type {number?} */
      this.length = this.tweens.length;
      return this;
    }
    /**
     * Starts tweening, all targets
     * @param {number?} time the tween start time
     * @returns {TweenCollection} this instance
     */
    start(time) {
      const T = time === void 0 ? KEC.Time() : time;
      this.tweens.map((tween) => tween.start(T));
      return this;
    }
    /**
     * Stops tweening, all targets and their chains
     * @returns {TweenCollection} this instance
     */
    stop() {
      this.tweens.map((tween) => tween.stop());
      return this;
    }
    /**
     * Pause tweening, all targets
     * @returns {TweenCollection} this instance
     */
    pause() {
      this.tweens.map((tween) => tween.pause());
      return this;
    }
    /**
     * Resume tweening, all targets
     * @returns {TweenCollection} this instance
     */
    resume() {
      this.tweens.map((tween) => tween.resume());
      return this;
    }
    /**
     * Schedule another tween or collection to start after
     * this one is complete.
     * @param {number?} args the tween start time
     * @returns {TweenCollection} this instance
     */
    chain(args) {
      const lastTween = this.tweens[this.length - 1];
      if (args instanceof TweenCollection) lastTween.chain(args.tweens);
      else if (args instanceof connect.tween) lastTween.chain(args);
      else throw new TypeError("KUTE.js - invalid chain value");
      return this;
    }
    /**
     * Check if any tween instance is playing
     * @param {number?} time the tween start time
     * @returns {TweenCollection} this instance
     */
    playing() {
      return this.tweens.some((tw) => tw.playing);
    }
    /**
     * Remove all tweens in the collection
     */
    removeTweens() {
      this.tweens = [];
    }
    /**
     * Returns the maximum animation duration
     * @returns {number} this instance
     */
    getMaxDuration() {
      const durations = [];
      this.tweens.forEach((tw) => {
        durations.push(tw._duration + tw._delay + tw._repeat * tw._repeatDelay);
      });
      return Math.max(durations);
    }
  };
  // src/interface/to.js
  const { tween: TweenConstructor$1 } = connect;
  /**
   * The `KUTE.to()` static method returns a new Tween object
   * for a single `HTMLElement` at its current state.
   *
   * @param {Element} element target element
   * @param {import("../../types/index.d.ts").tweenProps} endObject
   * @param {import("../../types/index.d.ts").tweenOptions} optionsObj tween options
   * @returns {import("../../types/index.d.ts").Tween} the resulting Tween object
   */
  function to(element, endObject, optionsObj) {
    const options = optionsObj || {};
    options.resetStart = endObject;
    return new TweenConstructor$1(selector(element), endObject, endObject, options);
  }
  // src/interface/fromTo.js
  const { tween: TweenConstructor } = connect;
  /**
   * The `KUTE.fromTo()` static method returns a new Tween object
   * for a single `HTMLElement` at a given state.
   *
   * @param {Element} element target element
   * @param {import("../../types/index.d.ts").tweenProps} startObject
   * @param {import("../../types/index.d.ts").tweenProps} endObject
   * @param {import("../../types/index.d.ts").tweenOptions} optionsObj tween options
   * @returns {import("../../types/index.d.ts").Tween} the resulting Tween object
   */
  function fromTo(element, startObject, endObject, optionsObj) {
    const options = optionsObj || {};
    return new TweenConstructor(selector(element), startObject, endObject, options);
  }
  // src/interface/allTo.js
  /**
   * The `KUTE.allTo()` static method creates a new Tween object
   * for multiple `HTMLElement`s, `HTMLCollection` or `NodeListat`
   * at their current state.
   *
   * @param {Element[] | HTMLCollection | NodeList} elements target elements
   * @param {import("../../types/index.d.ts").tweenProps} endObject
   * @param {import("../../types/index.d.ts").tweenProps} optionsObj progress
   * @returns {TweenCollection} the Tween object collection
   */
  function allTo(elements, endObject, optionsObj) {
    const options = optionsObj || {};
    options.resetStart = endObject;
    return new TweenCollection(selector(elements, true), endObject, endObject, options);
  }
  // src/interface/allFromTo.js
  /**
   * The `KUTE.allFromTo()` static method creates a new Tween object
   * for multiple `HTMLElement`s, `HTMLCollection` or `NodeListat`
   * at a given state.
   *
   * @param {Element[] | HTMLCollection | NodeList} elements target elements
   * @param {import("../../types/index.d.ts").tweenProps} startObject
   * @param {import("../../types/index.d.ts").tweenProps} endObject
   * @param {import("../../types/index.d.ts").tweenOptions} optionsObj tween options
   * @returns {TweenCollection} the Tween object collection
   */
  function allFromTo(elements, startObject, endObject, optionsObj) {
    const options = optionsObj || {};
    return new TweenCollection(selector(elements, true), startObject, endObject, options);
  }
  // src/animation/animation.js
  /**
   * Animation Class
   *
   * Registers components by populating KUTE.js objects and makes sure
   * no duplicate component / property is allowed.
   */
  var Animation = class {
    /**
     * @constructor
     * @param {import("../../types/index.d.ts").fullComponent} Component
     */
    constructor(Component) {
      try {
        if (Component.component in supportedProperties)
          throw Error(`KUTE - ${Component.component} already registered`);
        else if (Component.property in defaultValues)
          throw Error(`KUTE - ${Component.property} already registered`);
      } catch (e) {
        throw Error(e);
      }
      const ComponentName = Component.component;
      const Functions = {
        prepareProperty,
        prepareStart,
        onStart,
        onComplete,
        crossCheck,
      };
      const Category = Component.category;
      const Property = Component.property;
      const Length =
        (Component.properties && Component.properties.length) ||
        (Component.subProperties && Component.subProperties.length);
      supportedProperties[ComponentName] =
        Component.properties || Component.subProperties || Component.property;
      if ("defaultValue" in Component) {
        defaultValues[Property] = Component.defaultValue;
        this.supports = `${Property} property`;
      } else if (Component.defaultValues) {
        Object.keys(Component.defaultValues).forEach((dv) => {
          defaultValues[dv] = Component.defaultValues[dv];
        });
        this.supports = `${Length || Property} ${Property || Category} properties`;
      }
      if (Component.defaultOptions) Object.assign(defaultOptions$1, Component.defaultOptions);
      if (Component.functions)
        Object.keys(Functions).forEach((fn) => {
          if (fn in Component.functions) {
            if (typeof Component.functions[fn] === "function") {
              if (!Functions[fn][ComponentName]) Functions[fn][ComponentName] = {};
              if (!Functions[fn][ComponentName][Category || Property])
                Functions[fn][ComponentName][Category || Property] = Component.functions[fn];
            } else
              Object.keys(Component.functions[fn]).forEach((ofn) => {
                if (!Functions[fn][ComponentName]) Functions[fn][ComponentName] = {};
                if (!Functions[fn][ComponentName][ofn])
                  Functions[fn][ComponentName][ofn] = Component.functions[fn][ofn];
              });
          }
        });
      if (Component.Interpolate) {
        Object.keys(Component.Interpolate).forEach((fni) => {
          const compIntObj = Component.Interpolate[fni];
          if (typeof compIntObj === "function" && !interpolate[fni]) interpolate[fni] = compIntObj;
          else
            Object.keys(compIntObj).forEach((sfn) => {
              if (typeof compIntObj[sfn] === "function" && !interpolate[fni])
                interpolate[fni] = compIntObj[sfn];
            });
        });
        linkProperty[ComponentName] = Component.Interpolate;
      }
      if (Component.Util)
        Object.keys(Component.Util).forEach((fnu) => {
          if (!Util[fnu]) Util[fnu] = Component.Util[fnu];
        });
      return this;
    }
  };
  // src/util/trueDimension.js
  /**
   * trueDimension
   *
   * Returns the string value of a specific CSS property converted into a nice
   * { v = value, u = unit } object.
   *
   * @param {string} dimValue the property string value
   * @param {boolean | number} isAngle sets the utility to investigate angles
   * @returns {{v: number, u: string}} the true {value, unit} tuple
   */
  const trueDimension = (dimValue, isAngle) => {
    const intValue = parseInt(dimValue, 10) || 0;
    const mUnits = ["px", "%", "deg", "rad", "em", "rem", "vh", "vw"];
    let theUnit;
    for (let mIndex = 0; mIndex < mUnits.length; mIndex += 1)
      if (typeof dimValue === "string" && dimValue.includes(mUnits[mIndex])) {
        theUnit = mUnits[mIndex];
        break;
      }
    if (theUnit === void 0) theUnit = isAngle ? "deg" : "px";
    return {
      v: intValue,
      u: theUnit,
    };
  };
  // src/interpolation/numbers.js
  /**
   * Numbers Interpolation Function.
   *
   * @param {number} a start value
   * @param {number} b end value
   * @param {number} v progress
   * @returns {number} the interpolated number
   */
  function numbers(a, b, v) {
    return +a + (b - a) * v;
  }
  // src/components/boxModelBase.js
  /**
   * Sets the update function for the property.
   * @param {string} tweenProp the property name
   */
  function boxModelOnStart(tweenProp) {
    if (tweenProp in this.valuesEnd && !KEC[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        elem.style[tweenProp] =
          `${v > 0.99 || v < 0.01 ? ((numbers(a, b, v) * 10) >> 0) / 10 : numbers(a, b, v) >> 0}px`;
      };
  }
  const baseBoxProps = ["top", "left", "width", "height"];
  const baseBoxOnStart = {};
  baseBoxProps.forEach((x) => {
    baseBoxOnStart[x] = boxModelOnStart;
  });
  // src/components/boxModelEssential.js
  /**
   * Returns the current property computed style.
   * @param {string} tweenProp the property name
   * @returns {string} computed style for property
   */
  function getBoxModel(tweenProp) {
    return getStyleForProperty(this.element, tweenProp) || defaultValues[tweenProp];
  }
  /**
   * Returns the property tween object.
   * @param {string} tweenProp the property name
   * @param {string} value the property name
   * @returns {number} the property tween object
   */
  function prepareBoxModel(tweenProp, value) {
    const boxValue = trueDimension(value);
    const offsetProp = tweenProp === "height" ? "offsetHeight" : "offsetWidth";
    return boxValue.u === "%" ? (boxValue.v * this.element[offsetProp]) / 100 : boxValue.v;
  }
  const essentialBoxProps = ["top", "left", "width", "height"];
  const essentialBoxPropsValues = {
    top: 0,
    left: 0,
    width: 0,
    height: 0,
  };
  const essentialBoxOnStart = {};
  essentialBoxProps.forEach((x) => {
    essentialBoxOnStart[x] = boxModelOnStart;
  });
  const BoxModelEssential = {
    component: "essentialBoxModel",
    category: "boxModel",
    properties: essentialBoxProps,
    defaultValues: essentialBoxPropsValues,
    Interpolate: { numbers },
    functions: {
      prepareStart: getBoxModel,
      prepareProperty: prepareBoxModel,
      onStart: essentialBoxOnStart,
    },
    Util: { trueDimension },
  };
  // src/util/hexToRGB.js
  /**
   * hexToRGB
   *
   * Converts a #HEX color format into RGB
   * and returns a color object {r,g,b}.
   *
   * @param {string} hex the degree angle
   * @returns {import("../../types/index.d.ts").colorObject | null} the radian angle
   */
  const hexToRGB = (hex) => {
    const HEX = hex.replace(
      /^#?([a-f\d])([a-f\d])([a-f\d])$/i,
      (_, r, g, b) => r + r + g + g + b + b,
    );
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(HEX);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };
  // src/util/trueColor.js
  /**
   * trueColor
   *
   * Transform any color to rgba()/rgb() and return a nice RGB(a) object.
   *
   * @param {string} colorString the color input
   * @returns {import("../../types/index.d.ts").colorObject} the {r,g,b,a} color object
   */
  const trueColor = (colorString) => {
    let result;
    if (/rgb|rgba/.test(colorString)) {
      const vrgb = colorString.replace(/\s|\)/, "").split("(")[1].split(",");
      const colorAlpha = vrgb[3] ? vrgb[3] : null;
      if (!colorAlpha)
        result = {
          r: parseInt(vrgb[0], 10),
          g: parseInt(vrgb[1], 10),
          b: parseInt(vrgb[2], 10),
        };
      else
        result = {
          r: parseInt(vrgb[0], 10),
          g: parseInt(vrgb[1], 10),
          b: parseInt(vrgb[2], 10),
          a: parseFloat(colorAlpha),
        };
    }
    if (colorString.startsWith("#")) {
      const fromHex = hexToRGB(colorString);
      result = {
        r: fromHex.r,
        g: fromHex.g,
        b: fromHex.b,
      };
    }
    if (/transparent|none|initial|inherit/.test(colorString))
      result = {
        r: 0,
        g: 0,
        b: 0,
        a: 0,
      };
    if (!/^#|^rgb/.test(colorString)) {
      const siteHead = document.getElementsByTagName("head")[0];
      siteHead.style.color = colorString;
      let webColor = getComputedStyle(siteHead, null).color;
      webColor = /rgb/.test(webColor) ? webColor.replace(/[^\d,]/g, "").split(",") : [0, 0, 0];
      siteHead.style.color = "";
      result = {
        r: parseInt(webColor[0], 10),
        g: parseInt(webColor[1], 10),
        b: parseInt(webColor[2], 10),
      };
    }
    return result;
  };
  // src/interpolation/colors.js
  /**
   * Color Interpolation Function.
   *
   * @param {import("../../types/index.d.ts").colorObject} a start color
   * @param {import("../../types/index.d.ts").colorObject} b end color
   * @param {number} v progress
   * @returns {string} the resulting color
   */
  function colors(a, b, v) {
    const _c = {};
    const ep = ")";
    const cm = ",";
    const rgb = "rgb(";
    const rgba = "rgba(";
    Object.keys(b).forEach((c) => {
      if (c !== "a") _c[c] = numbers(a[c], b[c], v) >> 0 || 0;
      else if (a[c] && b[c]) _c[c] = ((numbers(a[c], b[c], v) * 100) >> 0) / 100;
    });
    return !_c.a
      ? rgb + _c.r + cm + _c.g + cm + _c.b + ep
      : rgba + _c.r + cm + _c.g + cm + _c.b + cm + _c.a + ep;
  }
  // src/components/colorPropertiesBase.js
  const supportedColors$1 = [
    "color",
    "backgroundColor",
    "outlineColor",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ];
  /**
   * Sets the property update function.
   * @param {string} tweenProp the property name
   */
  function onStartColors(tweenProp) {
    if (this.valuesEnd[tweenProp] && !KEC[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        elem.style[tweenProp] = colors(a, b, v);
      };
  }
  const colorsOnStart$1 = {};
  supportedColors$1.forEach((x) => {
    colorsOnStart$1[x] = onStartColors;
  });
  // src/components/colorProperties.js
  const supportedColors = [
    "color",
    "backgroundColor",
    "outlineColor",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ];
  const defaultColors = {};
  supportedColors.forEach((tweenProp) => {
    defaultColors[tweenProp] = "#000";
  });
  const colorsOnStart = {};
  supportedColors.forEach((x) => {
    colorsOnStart[x] = onStartColors;
  });
  /**
   * Returns the current property computed style.
   * @param {string} prop the property name
   * @returns {string} property computed style
   */
  function getColor(prop) {
    return getStyleForProperty(this.element, prop) || defaultValues[prop];
  }
  /**
   * Returns the property tween object.
   * @param {string} _ the property name
   * @param {string} value the property value
   * @returns {import("../../types/index.d.ts").colorObject} the property tween object
   */
  function prepareColor(_, value) {
    return trueColor(value);
  }
  const colorProperties = {
    component: "colorProperties",
    category: "colors",
    properties: supportedColors,
    defaultValues: defaultColors,
    Interpolate: {
      numbers,
      colors,
    },
    functions: {
      prepareStart: getColor,
      prepareProperty: prepareColor,
      onStart: colorsOnStart,
    },
    Util: { trueColor },
  };
  // src/components/htmlAttributesBase.js
  const attributes = {};
  const onStartAttr = {
    /**
     * onStartAttr.attr
     *
     * Sets the sub-property update function.
     * @param {string} tweenProp the property name
     */
    attr(tweenProp) {
      if (!KEC[tweenProp] && this.valuesEnd[tweenProp])
        KEC[tweenProp] = (elem, vS, vE, v) => {
          Object.keys(vE).forEach((oneAttr) => {
            KEC.attributes[oneAttr](elem, oneAttr, vS[oneAttr], vE[oneAttr], v);
          });
        };
    },
    /**
     * onStartAttr.attributes
     *
     * Sets the update function for the property.
     * @param {string} tweenProp the property name
     */
    attributes(tweenProp) {
      if (!KEC[tweenProp] && this.valuesEnd.attr) KEC[tweenProp] = attributes;
    },
  };
  // src/components/htmlAttributes.js
  const ComponentName = "htmlAttributes";
  const svgColors = ["fill", "stroke", "stop-color"];
  /**
   * Returns non-camelcase property name.
   * @param {string} a the camelcase property name
   * @returns {string} the non-camelcase property name
   */
  function replaceUppercase(a) {
    return a.replace(/[A-Z]/g, "-$&").toLowerCase();
  }
  /**
   * Returns the current attribute value.
   * @param {string} _ the property name
   * @param {string} value the property value
   * @returns {{[x:string]: string}} attribute value
   */
  function getAttr(_, value) {
    const attrStartValues = {};
    Object.keys(value).forEach((attr) => {
      const attribute = replaceUppercase(attr).replace(/_+[a-z]+/, "");
      const currentValue = this.element.getAttribute(attribute);
      attrStartValues[attribute] = svgColors.includes(attribute)
        ? currentValue || "rgba(0,0,0,0)"
        : currentValue || (/opacity/i.test(attr) ? 1 : 0);
    });
    return attrStartValues;
  }
  /**
   * Returns the property tween object.
   * @param {string} tweenProp the property name
   * @param {string} attrObj the property value
   * @returns {number} the property tween object
   */
  function prepareAttr(tweenProp, attrObj) {
    const attributesObject = {};
    Object.keys(attrObj).forEach((p) => {
      const prop = replaceUppercase(p);
      const regex = /(%|[a-z]+)$/;
      const currentValue = this.element.getAttribute(prop.replace(/_+[a-z]+/, ""));
      if (!svgColors.includes(prop)) {
        if (currentValue !== null && regex.test(currentValue)) {
          const unit = trueDimension(currentValue).u || trueDimension(attrObj[p]).u;
          const suffix = /%/.test(unit) ? "_percent" : `_${unit}`;
          onStart[ComponentName][prop + suffix] = (tp) => {
            if (this.valuesEnd[tweenProp] && this.valuesEnd[tweenProp][tp] && !(tp in attributes))
              attributes[tp] = (elem, oneAttr, a, b, v) => {
                const _p = oneAttr.replace(suffix, "");
                elem.setAttribute(_p, ((numbers(a.v, b.v, v) * 1e3) >> 0) / 1e3 + b.u);
              };
          };
          attributesObject[prop + suffix] = trueDimension(attrObj[p]);
        } else if (
          !regex.test(attrObj[p]) ||
          currentValue === null ||
          (currentValue && !regex.test(currentValue))
        ) {
          onStart[ComponentName][prop] = (tp) => {
            if (this.valuesEnd[tweenProp] && this.valuesEnd[tweenProp][tp] && !(tp in attributes))
              attributes[tp] = (elem, oneAttr, a, b, v) => {
                elem.setAttribute(oneAttr, ((numbers(a, b, v) * 1e3) >> 0) / 1e3);
              };
          };
          attributesObject[prop] = parseFloat(attrObj[p]);
        }
      } else {
        onStart[ComponentName][prop] = (tp) => {
          if (this.valuesEnd[tweenProp] && this.valuesEnd[tweenProp][tp] && !(tp in attributes))
            attributes[tp] = (elem, oneAttr, a, b, v) => {
              elem.setAttribute(oneAttr, colors(a, b, v));
            };
        };
        attributesObject[prop] = trueColor(attrObj[p]) || defaultValues.htmlAttributes[p];
      }
    });
    return attributesObject;
  }
  const htmlAttributes = {
    component: ComponentName,
    property: "attr",
    subProperties: ["fill", "stroke", "stop-color", "fill-opacity", "stroke-opacity"],
    defaultValue: {
      fill: "rgb(0,0,0)",
      stroke: "rgb(0,0,0)",
      "stop-color": "rgb(0,0,0)",
      opacity: 1,
      "stroke-opacity": 1,
      "fill-opacity": 1,
    },
    Interpolate: {
      numbers,
      colors,
    },
    functions: {
      prepareStart: getAttr,
      prepareProperty: prepareAttr,
      onStart: onStartAttr,
    },
    Util: {
      replaceUppercase,
      trueColor,
      trueDimension,
    },
  };
  // src/components/opacityPropertyBase.js
  /**
   * Sets the property update function.
   * @param {string} tweenProp the property name
   */
  function onStartOpacity(tweenProp) {
    if (tweenProp in this.valuesEnd && !KEC[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        elem.style[tweenProp] = ((numbers(a, b, v) * 1e3) >> 0) / 1e3;
      };
  }
  // src/components/opacityProperty.js
  /**
   * Returns the current property computed style.
   * @param {string} tweenProp the property name
   * @returns {string} computed style for property
   */
  function getOpacity(tweenProp) {
    return getStyleForProperty(this.element, tweenProp);
  }
  /**
   * Returns the property tween object.
   * @param {string} _ the property name
   * @param {string} value the property value
   * @returns {number} the property tween object
   */
  function prepareOpacity(_, value) {
    return parseFloat(value);
  }
  const OpacityProperty = {
    component: "opacityProperty",
    property: "opacity",
    defaultValue: 1,
    Interpolate: { numbers },
    functions: {
      prepareStart: getOpacity,
      prepareProperty: prepareOpacity,
      onStart: onStartOpacity,
    },
  };
  // src/components/textWriteBase.js
  const lowerCaseAlpha = String("abcdefghijklmnopqrstuvwxyz").split("");
  const upperCaseAlpha = String("abcdefghijklmnopqrstuvwxyz").toUpperCase().split("");
  const nonAlpha = String("~!@#$%^&*()_+{}[];'<>,./?=-").split("");
  const numeric = String("0123456789").split("");
  const alphaNumeric = lowerCaseAlpha.concat(upperCaseAlpha, numeric);
  const charSet = {
    alpha: lowerCaseAlpha,
    upper: upperCaseAlpha,
    symbols: nonAlpha,
    numeric,
    alphanumeric: alphaNumeric,
    all: alphaNumeric.concat(nonAlpha),
  };
  const onStartWrite = {
    /**
     * onStartWrite.text
     *
     * Sets the property update function.
     * @param {string} tweenProp the property name
     */
    text(tweenProp) {
      if (!KEC[tweenProp] && this.valuesEnd[tweenProp]) {
        const chars = this._textChars;
        let charsets = charSet[defaultOptions$1.textChars];
        if (chars in charSet) charsets = charSet[chars];
        else if (chars && chars.length) charsets = chars;
        KEC[tweenProp] = (elem, a, b, v) => {
          let initialText = "";
          let endText = "";
          const finalText = b === "" ? " " : b;
          const firstLetterA = a.substring(0);
          const firstLetterB = b.substring(0);
          const pointer = charsets[(Math.random() * charsets.length) >> 0];
          if (a === " ") {
            endText = firstLetterB.substring(
              Math.min(v * firstLetterB.length, firstLetterB.length) >> 0,
              0,
            );
            elem.innerHTML = v < 1 ? endText + pointer : finalText;
          } else if (b === " ") {
            initialText = firstLetterA.substring(
              0,
              Math.min((1 - v) * firstLetterA.length, firstLetterA.length) >> 0,
            );
            elem.innerHTML = v < 1 ? initialText + pointer : finalText;
          } else {
            initialText = firstLetterA.substring(
              firstLetterA.length,
              Math.min(v * firstLetterA.length, firstLetterA.length) >> 0,
            );
            endText = firstLetterB.substring(
              0,
              Math.min(v * firstLetterB.length, firstLetterB.length) >> 0,
            );
            elem.innerHTML = v < 1 ? endText + pointer + initialText : finalText;
          }
        };
      }
    },
    /**
     * onStartWrite.number
     *
     * Sets the property update function.
     * @param {string} tweenProp the property name
     */
    number(tweenProp) {
      if (tweenProp in this.valuesEnd && !KEC[tweenProp])
        KEC[tweenProp] = (elem, a, b, v) => {
          elem.innerHTML = numbers(a, b, v) >> 0;
        };
    },
  };
  // src/components/textWrite.js
  function wrapContentsSpan(el, classNAME) {
    let textWriteWrapper;
    let newElem;
    if (typeof el === "string") {
      newElem = document.createElement("SPAN");
      newElem.innerHTML = el;
      newElem.className = classNAME;
      return newElem;
    }
    if (!el.children.length || (el.children.length && el.children[0].className !== classNAME)) {
      const elementInnerHTML = el.innerHTML;
      textWriteWrapper = document.createElement("SPAN");
      textWriteWrapper.className = classNAME;
      textWriteWrapper.innerHTML = elementInnerHTML;
      el.appendChild(textWriteWrapper);
      el.innerHTML = textWriteWrapper.outerHTML;
    } else if (el.children.length && el.children[0].className === classNAME)
      [textWriteWrapper] = el.children;
    return textWriteWrapper;
  }
  function getTextPartsArray(el, classNAME) {
    let elementsArray = [];
    const len = el.children.length;
    if (len) {
      const textParts = [];
      let remainingMarkup = el.innerHTML;
      let wrapperParts;
      for (let i = 0, currentChild, childOuter, unTaggedContent; i < len; i += 1) {
        currentChild = el.children[i];
        childOuter = currentChild.outerHTML;
        wrapperParts = remainingMarkup.split(childOuter);
        if (wrapperParts[0] !== "") {
          unTaggedContent = wrapContentsSpan(wrapperParts[0], classNAME);
          textParts.push(unTaggedContent);
          remainingMarkup = remainingMarkup.replace(wrapperParts[0], "");
        } else if (wrapperParts[1] !== "") {
          unTaggedContent = wrapContentsSpan(wrapperParts[1].split("<")[0], classNAME);
          textParts.push(unTaggedContent);
          remainingMarkup = remainingMarkup.replace(wrapperParts[0].split("<")[0], "");
        }
        if (!currentChild.classList.contains(classNAME)) currentChild.classList.add(classNAME);
        textParts.push(currentChild);
        remainingMarkup = remainingMarkup.replace(childOuter, "");
      }
      if (remainingMarkup !== "") {
        const unTaggedRemaining = wrapContentsSpan(remainingMarkup, classNAME);
        textParts.push(unTaggedRemaining);
      }
      elementsArray = elementsArray.concat(textParts);
    } else elementsArray = elementsArray.concat([wrapContentsSpan(el, classNAME)]);
    return elementsArray;
  }
  function setSegments(target, newText) {
    const oldTargetSegs = getTextPartsArray(target, "text-part");
    const newTargetSegs = getTextPartsArray(wrapContentsSpan(newText), "text-part");
    target.innerHTML = "";
    target.innerHTML += oldTargetSegs
      .map((s) => {
        s.className += " oldText";
        return s.outerHTML;
      })
      .join("");
    target.innerHTML += newTargetSegs
      .map((s) => {
        s.className += " newText";
        return s.outerHTML.replace(s.innerHTML, "");
      })
      .join("");
    return [oldTargetSegs, newTargetSegs];
  }
  function createTextTweens(target, newText, ops) {
    if (target.playing) return false;
    const options = ops || {};
    options.duration = 1e3;
    if (ops.duration === "auto") options.duration = "auto";
    else if (Number.isFinite(ops.duration * 1)) options.duration = ops.duration * 1;
    const TweenContructor = connect.tween;
    const segs = setSegments(target, newText);
    const oldTargetSegs = segs[0];
    const newTargetSegs = segs[1];
    const oldTargets = [].slice.call(target.getElementsByClassName("oldText")).reverse();
    const newTargets = [].slice.call(target.getElementsByClassName("newText"));
    let textTween = [];
    let totalDelay = 0;
    textTween = textTween.concat(
      oldTargets.map((el, i) => {
        options.duration =
          options.duration === "auto" ? oldTargetSegs[i].innerHTML.length * 75 : options.duration;
        options.delay = totalDelay;
        options.onComplete = null;
        totalDelay += options.duration;
        return new TweenContructor(el, { text: el.innerHTML }, { text: "" }, options);
      }),
    );
    textTween = textTween.concat(
      newTargets.map((el, i) => {
        function onComplete() {
          target.innerHTML = newText;
          target.playing = false;
        }
        options.duration =
          options.duration === "auto" ? newTargetSegs[i].innerHTML.length * 75 : options.duration;
        options.delay = totalDelay;
        options.onComplete = i === newTargetSegs.length - 1 ? onComplete : null;
        totalDelay += options.duration;
        return new TweenContructor(el, { text: "" }, { text: newTargetSegs[i].innerHTML }, options);
      }),
    );
    textTween.start = function startTweens() {
      if (!target.playing) {
        textTween.forEach((tw) => tw.start());
        target.playing = true;
      }
    };
    return textTween;
  }
  /**
   * Returns the current element `innerHTML`.
   * @returns {string} computed style for property
   */
  function getWrite() {
    return this.element.innerHTML;
  }
  /**
   * Returns the property tween object.
   * @param {string} tweenProp the property name
   * @param {string} value the property value
   * @returns {number | string} the property tween object
   */
  function prepareText(tweenProp, value) {
    if (tweenProp === "number") return parseFloat(value);
    return value === "" ? " " : value;
  }
  const TextWrite = {
    component: "textWriteProperties",
    category: "textWrite",
    properties: ["text", "number"],
    defaultValues: {
      text: " ",
      number: "0",
    },
    defaultOptions: { textChars: "alpha" },
    Interpolate: { numbers },
    functions: {
      prepareStart: getWrite,
      prepareProperty: prepareText,
      onStart: onStartWrite,
    },
    Util: {
      charSet,
      createTextTweens,
    },
  };
  // src/interpolation/perspective.js
  /**
   * Perspective Interpolation Function.
   *
   * @param {number} a start value
   * @param {number} b end value
   * @param {string} u unit
   * @param {number} v progress
   * @returns {string} the perspective function in string format
   */
  function perspective(a, b, u, v) {
    return `perspective(${(((a + (b - a) * v) * 1e3) >> 0) / 1e3}${u})`;
  }
  // src/interpolation/translate3d.js
  /**
   * Translate 3D Interpolation Function.
   *
   * @param {number[]} a start [x,y,z] position
   * @param {number[]} b end [x,y,z] position
   * @param {string} u unit, usually `px` degrees
   * @param {number} v progress
   * @returns {string} the interpolated 3D translation string
   */
  function translate3d(a, b, u, v) {
    const translateArray = [];
    for (let ax = 0; ax < 3; ax += 1)
      translateArray[ax] =
        (a[ax] || b[ax] ? (((a[ax] + (b[ax] - a[ax]) * v) * 1e3) >> 0) / 1e3 : 0) + u;
    return `translate3d(${translateArray.join(",")})`;
  }
  // src/interpolation/rotate3d.js
  /**
   * 3D Rotation Interpolation Function.
   *
   * @param {number} a start [x,y,z] angles
   * @param {number} b end [x,y,z] angles
   * @param {string} u unit, usually `deg` degrees
   * @param {number} v progress
   * @returns {string} the interpolated 3D rotation string
   */
  function rotate3d(a, b, u, v) {
    let rotateStr = "";
    rotateStr +=
      a[0] || b[0] ? `rotateX(${(((a[0] + (b[0] - a[0]) * v) * 1e3) >> 0) / 1e3}${u})` : "";
    rotateStr +=
      a[1] || b[1] ? `rotateY(${(((a[1] + (b[1] - a[1]) * v) * 1e3) >> 0) / 1e3}${u})` : "";
    rotateStr +=
      a[2] || b[2] ? `rotateZ(${(((a[2] + (b[2] - a[2]) * v) * 1e3) >> 0) / 1e3}${u})` : "";
    return rotateStr;
  }
  // src/interpolation/translate.js
  /**
   * Translate 2D Interpolation Function.
   *
   * @param {number[]} a start [x,y] position
   * @param {number[]} b end [x,y] position
   * @param {string} u unit, usually `px` degrees
   * @param {number} v progress
   * @returns {string} the interpolated 2D translation string
   */
  function translate(a, b, u, v) {
    const translateArray = [];
    translateArray[0] =
      (a[0] === b[0] ? b[0] : (((a[0] + (b[0] - a[0]) * v) * 1e3) >> 0) / 1e3) + u;
    translateArray[1] =
      a[1] || b[1]
        ? (a[1] === b[1] ? b[1] : (((a[1] + (b[1] - a[1]) * v) * 1e3) >> 0) / 1e3) + u
        : "0";
    return `translate(${translateArray.join(",")})`;
  }
  // src/interpolation/rotate.js
  /**
   * 2D Rotation Interpolation Function.
   *
   * @param {number} a start angle
   * @param {number} b end angle
   * @param {string} u unit, usually `deg` degrees
   * @param {number} v progress
   * @returns {string} the interpolated rotation
   */
  function rotate(a, b, u, v) {
    return `rotate(${(((a + (b - a) * v) * 1e3) >> 0) / 1e3}${u})`;
  }
  // src/interpolation/scale.js
  /**
   * Scale Interpolation Function.
   *
   * @param {number} a start scale
   * @param {number} b end scale
   * @param {number} v progress
   * @returns {string} the interpolated scale
   */
  function scale$1(a, b, v) {
    return `scale(${(((a + (b - a) * v) * 1e3) >> 0) / 1e3})`;
  }
  // src/interpolation/skew.js
  /**
   * Skew Interpolation Function.
   *
   * @param {number} a start {x,y} angles
   * @param {number} b end {x,y} angles
   * @param {string} u unit, usually `deg` degrees
   * @param {number} v progress
   * @returns {string} the interpolated string value of skew(s)
   */
  function skew(a, b, u, v) {
    const skewArray = [];
    skewArray[0] = (a[0] === b[0] ? b[0] : (((a[0] + (b[0] - a[0]) * v) * 1e3) >> 0) / 1e3) + u;
    skewArray[1] =
      a[1] || b[1]
        ? (a[1] === b[1] ? b[1] : (((a[1] + (b[1] - a[1]) * v) * 1e3) >> 0) / 1e3) + u
        : "0";
    return `skew(${skewArray.join(",")})`;
  }
  // src/components/transformFunctionsBase.js
  /**
   * Sets the property update function.
   * * same to svgTransform, htmlAttributes
   * @param {string} tweenProp the property name
   */
  function onStartTransform(tweenProp) {
    if (!KEC[tweenProp] && this.valuesEnd[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        elem.style[tweenProp] =
          (a.perspective || b.perspective
            ? perspective(a.perspective, b.perspective, "px", v)
            : "") +
          (a.translate3d ? translate3d(a.translate3d, b.translate3d, "px", v) : "") +
          (a.rotate3d ? rotate3d(a.rotate3d, b.rotate3d, "deg", v) : "") +
          (a.skew ? skew(a.skew, b.skew, "deg", v) : "") +
          (a.scale || b.scale ? scale$1(a.scale, b.scale, v) : "");
      };
  }
  // src/components/transformFunctions.js
  /**
   * Returns the current property inline style.
   * @param {string} tweenProp the property name
   * @returns {string} inline style for property
   */
  function getTransform(tweenProp) {
    const currentStyle = getInlineStyle(this.element);
    return currentStyle[tweenProp] ? currentStyle[tweenProp] : defaultValues[tweenProp];
  }
  /**
   * Returns the property tween object.
   * @param {string} _ the property name
   * @param {Object<string, string | number | (string | number)[]>} obj the property value
   * @returns {import("../../types/index.d.ts").transformFObject} the property tween object
   */
  function prepareTransform(_, obj) {
    const prepAxis = ["X", "Y", "Z"];
    const transformObject = {};
    const translateArray = [];
    const rotateArray = [];
    const skewArray = [];
    const arrayFunctions = ["translate3d", "translate", "rotate3d", "skew"];
    Object.keys(obj).forEach((x) => {
      const pv =
        typeof obj[x] === "object" && obj[x].length
          ? obj[x].map((v) => parseInt(v, 10))
          : parseInt(obj[x], 10);
      if (arrayFunctions.includes(x)) {
        const propId = x === "translate" || x === "rotate" ? `${x}3d` : x;
        if (x === "skew")
          transformObject[propId] = pv.length ? [pv[0] || 0, pv[1] || 0] : [pv || 0, 0];
        else if (x === "translate")
          transformObject[propId] = pv.length
            ? [pv[0] || 0, pv[1] || 0, pv[2] || 0]
            : [pv || 0, 0, 0];
        else transformObject[propId] = [pv[0] || 0, pv[1] || 0, pv[2] || 0];
      } else if (/[XYZ]/.test(x)) {
        const fn = x.replace(/[XYZ]/, "");
        const fnId = fn === "skew" ? fn : `${fn}3d`;
        const fnLen = fn === "skew" ? 2 : 3;
        let fnArray = [];
        if (fn === "translate") fnArray = translateArray;
        else if (fn === "rotate") fnArray = rotateArray;
        else if (fn === "skew") fnArray = skewArray;
        for (let fnIndex = 0; fnIndex < fnLen; fnIndex += 1) {
          const fnAxis = prepAxis[fnIndex];
          fnArray[fnIndex] = `${fn}${fnAxis}` in obj ? parseInt(obj[`${fn}${fnAxis}`], 10) : 0;
        }
        transformObject[fnId] = fnArray;
      } else if (x === "rotate") transformObject.rotate3d = [0, 0, pv];
      else transformObject[x] = x === "scale" ? parseFloat(obj[x]) : pv;
    });
    return transformObject;
  }
  /**
   * Prepare tween object in advance for `to()` method.
   * @param {string} tweenProp the property name
   */
  function crossCheckTransform(tweenProp) {
    if (this.valuesEnd[tweenProp]) {
      if (this.valuesEnd[tweenProp]) {
        if (this.valuesEnd[tweenProp].perspective && !this.valuesStart[tweenProp].perspective)
          this.valuesStart[tweenProp].perspective = this.valuesEnd[tweenProp].perspective;
      }
    }
  }
  const TransformFunctions = {
    component: "transformFunctions",
    property: "transform",
    subProperties: [
      "perspective",
      "translate3d",
      "translateX",
      "translateY",
      "translateZ",
      "translate",
      "rotate3d",
      "rotateX",
      "rotateY",
      "rotateZ",
      "rotate",
      "skewX",
      "skewY",
      "skew",
      "scale",
    ],
    defaultValues: {
      perspective: 400,
      translate3d: [0, 0, 0],
      translateX: 0,
      translateY: 0,
      translateZ: 0,
      translate: [0, 0],
      rotate3d: [0, 0, 0],
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      rotate: 0,
      skewX: 0,
      skewY: 0,
      skew: [0, 0],
      scale: 1,
    },
    functions: {
      prepareStart: getTransform,
      prepareProperty: prepareTransform,
      onStart: onStartTransform,
      crossCheck: crossCheckTransform,
    },
    Interpolate: {
      perspective,
      translate3d,
      rotate3d,
      translate,
      rotate,
      scale: scale$1,
      skew,
    },
  };
  // src/components/svgDrawBase.js
  /**
   * Sets the property update function.
   * @param {string} tweenProp the property name
   */
  function onStartDraw(tweenProp) {
    if (tweenProp in this.valuesEnd && !KEC[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        const pathLength = ((a.l * 100) >> 0) / 100;
        const start = ((numbers(a.s, b.s, v) * 100) >> 0) / 100;
        const end = ((numbers(a.e, b.e, v) * 100) >> 0) / 100;
        const offset = 0 - start;
        const dashOne = end + offset;
        elem.style.strokeDashoffset = `${offset}px`;
        elem.style.strokeDasharray = `${(((dashOne < 1 ? 0 : dashOne) * 100) >> 0) / 100}px, ${pathLength}px`;
      };
  }
  // src/components/svgDraw.js
  /**
   * Convert a `<path>` length percent value to absolute.
   * @param {string} v raw value
   * @param {number} l length value
   * @returns {number} the absolute value
   */
  function percent(v, l) {
    return (parseFloat(v) / 100) * l;
  }
  /**
   * Returns the `<rect>` length.
   * It doesn't compute `rx` and / or `ry` of the element.
   * @see http://stackoverflow.com/a/30376660
   * @param {SVGRectElement} el target element
   * @returns {number} the `<rect>` length
   */
  function getRectLength(el) {
    const w = el.getAttribute("width");
    const h = el.getAttribute("height");
    return w * 2 + h * 2;
  }
  /**
   * Returns the `<polyline>` / `<polygon>` length.
   * @param {SVGPolylineElement | SVGPolygonElement} el target element
   * @returns {number} the element length
   */
  function getPolyLength(el) {
    const points = el.getAttribute("points").split(" ");
    let len = 0;
    if (points.length > 1) {
      const coord = (p) => {
        const c = p.split(",");
        if (c.length !== 2) return 0;
        if (Number.isNaN(c[0] * 1) || Number.isNaN(c[1] * 1)) return 0;
        return [parseFloat(c[0]), parseFloat(c[1])];
      };
      const dist = (c1, c2) => {
        if (c1 !== void 0 && c2 !== void 0)
          return Math.sqrt((c2[0] - c1[0]) ** 2 + (c2[1] - c1[1]) ** 2);
        return 0;
      };
      if (points.length > 2)
        for (let i = 0; i < points.length - 1; i += 1)
          len += dist(coord(points[i]), coord(points[i + 1]));
      len +=
        el.tagName === "polygon" ? dist(coord(points[0]), coord(points[points.length - 1])) : 0;
    }
    return len;
  }
  /**
   * Returns the `<line>` length.
   * @param {SVGLineElement} el target element
   * @returns {number} the element length
   */
  function getLineLength$1(el) {
    const x1 = el.getAttribute("x1");
    const x2 = el.getAttribute("x2");
    const y1 = el.getAttribute("y1");
    const y2 = el.getAttribute("y2");
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  }
  /**
   * Returns the `<circle>` length.
   * @param {SVGCircleElement} el target element
   * @returns {number} the element length
   */
  function getCircleLength(el) {
    const r = el.getAttribute("r");
    return 2 * Math.PI * r;
  }
  /**
   * Returns the `<ellipse>` length.
   * @param {SVGEllipseElement} el target element
   * @returns {number} the element length
   */
  function getEllipseLength(el) {
    const rx = el.getAttribute("rx");
    const ry = el.getAttribute("ry");
    const len = 2 * rx;
    const wid = 2 * ry;
    return (Math.sqrt(0.5 * (len * len + wid * wid)) * (Math.PI * 2)) / 2;
  }
  /**
   * Returns the shape length.
   * @param {SVGPathCommander.shapeTypes} el target element
   * @returns {number} the element length
   */
  function getTotalLength$2(el) {
    if (el.tagName === "rect") return getRectLength(el);
    if (el.tagName === "circle") return getCircleLength(el);
    if (el.tagName === "ellipse") return getEllipseLength(el);
    if (["polygon", "polyline"].includes(el.tagName)) return getPolyLength(el);
    if (el.tagName === "line") return getLineLength$1(el);
    return 0;
  }
  /**
   * Returns the property tween object.
   * @param {SVGPathCommander.shapeTypes} element the target element
   * @param {string | import("../../types/index.d.ts").drawObject} value the property value
   * @returns {import("../../types/index.d.ts").drawObject} the property tween object
   */
  function getDraw(element, value) {
    const length = /path|glyph/.test(element.tagName)
      ? element.getTotalLength()
      : getTotalLength$2(element);
    let start;
    let end;
    let dasharray;
    let offset;
    if (value instanceof Object && Object.keys(value).every((v) => ["s", "e", "l"].includes(v)))
      return value;
    if (typeof value === "string") {
      const v = value.split(/,|\s/);
      start = /%/.test(v[0]) ? percent(v[0].trim(), length) : parseFloat(v[0]);
      end = /%/.test(v[1]) ? percent(v[1].trim(), length) : parseFloat(v[1]);
    } else if (typeof value === "undefined") {
      offset = parseFloat(getStyleForProperty(element, "stroke-dashoffset"));
      dasharray = getStyleForProperty(element, "stroke-dasharray").split(",");
      start = 0 - offset;
      end = parseFloat(dasharray[0]) + start || length;
    }
    return {
      s: start,
      e: end,
      l: length,
    };
  }
  /**
   * Reset CSS properties associated with the `draw` property.
   * @param {SVGPathCommander.shapeTypes} element target
   */
  function resetDraw(elem) {
    elem.style.strokeDashoffset = "";
    elem.style.strokeDasharray = "";
  }
  /**
   * Returns the property tween object.
   * @returns {import("../../types/index.d.ts").drawObject} the property tween object
   */
  function getDrawValue() {
    return getDraw(this.element);
  }
  /**
   * Returns the property tween object.
   * @param {string} _ the property name
   * @param {string | import("../../types/index.d.ts").drawObject} value the property value
   * @returns {import("../../types/index.d.ts").drawObject} the property tween object
   */
  function prepareDraw(_, value) {
    return getDraw(this.element, value);
  }
  const SvgDrawProperty = {
    component: "svgDraw",
    property: "draw",
    defaultValue: "0% 0%",
    Interpolate: { numbers },
    functions: {
      prepareStart: getDrawValue,
      prepareProperty: prepareDraw,
      onStart: onStartDraw,
    },
    Util: {
      getRectLength,
      getPolyLength,
      getLineLength: getLineLength$1,
      getCircleLength,
      getEllipseLength,
      getTotalLength: getTotalLength$2,
      resetDraw,
      getDraw,
      percent,
    },
  };
  // node_modules/.pnpm/@thednp+dommatrix@3.1.7/node_modules/@thednp/dommatrix/dist/dommatrix.mjs
  var _Class$1;
  var version$2 = "3.1.7";
  /** The property names of a JSONMatrix, used for compatibility checks */
  const JSON_KEYS = Object.keys({
    a: 1,
    b: 0,
    c: 0,
    d: 1,
    e: 0,
    f: 0,
    m11: 1,
    m12: 0,
    m13: 0,
    m14: 0,
    m21: 0,
    m22: 1,
    m23: 0,
    m24: 0,
    m31: 0,
    m32: 0,
    m33: 1,
    m34: 0,
    m41: 0,
    m42: 0,
    m43: 0,
    m44: 1,
    is2D: true,
    isIdentity: true,
  });
  /** Checks if an array is compatible with CSSMatrix */
  const isCompatibleArray = (array) => {
    return (
      (array instanceof Float64Array ||
        array instanceof Float32Array ||
        (Array.isArray(array) && array.every((x) => typeof x === "number"))) &&
      [6, 16].some((x) => array.length === x)
    );
  };
  /** Checks if an object is compatible with CSSMatrix */
  const isCompatibleObject = (object) => {
    return (
      (typeof DOMMatrix !== "undefined" && object instanceof DOMMatrix) ||
      object instanceof CSSMatrix ||
      (typeof object === "object" && JSON_KEYS.every((k) => object && k in object))
    );
  };
  /**
   * Creates a new mutable `CSSMatrix` instance given an array of 16/6 floating point values.
   * This static method invalidates arrays that contain non-number elements.
   *
   * If the array has six values, the result is a 2D matrix; if the array has 16 values,
   * the result is a 3D matrix. Otherwise, a TypeError exception is thrown.
   *
   * @param array an `Array` to feed values from.
   * @param target an optional matrix instance to write the values into; when omitted
   * a new matrix is returned. Used internally by `setMatrixValue` to mutate in place.
   * @return the resulted matrix.
   */
  const fromArray = (array, target) => {
    if (!isCompatibleArray(array))
      throw TypeError(
        `CSSMatrix: "${Array.from(array).join(",")}" must be an array with 6/16 numbers.`,
      );
    if (array.length === 16) {
      const [m11, m12, m13, m14, m21, m22, m23, m24, m31, m32, m33, m34, m41, m42, m43, m44] =
        array;
      return writeValues(
        target !== null && target !== void 0 ? target : new CSSMatrix(),
        m11,
        m12,
        m13,
        m14,
        m21,
        m22,
        m23,
        m24,
        m31,
        m32,
        m33,
        m34,
        m41,
        m42,
        m43,
        m44,
      );
    }
    const [M11, M12, M21, M22, M41, M42] = array;
    return writeValues(
      target !== null && target !== void 0 ? target : new CSSMatrix(),
      M11,
      M12,
      0,
      0,
      M21,
      M22,
      0,
      0,
      0,
      0,
      1,
      0,
      M41,
      M42,
      0,
      1,
    );
  };
  /**
   * Internal helper that writes the 16 values of a matrix into a given `CSSMatrix`
   * instance. This is the single place where all 22 aliases (`a`-`f` and `m11`-`m44`)
   * are written, so every write path keeps the instance monomorphic.
   *
   * @param target the matrix instance to write the values into.
   * @param m11 the `m11` value.
   * @param m12 the `m12` value.
   * @param m13 the `m13` value.
   * @param m14 the `m14` value.
   * @param m21 the `m21` value.
   * @param m22 the `m22` value.
   * @param m23 the `m23` value.
   * @param m24 the `m24` value.
   * @param m31 the `m31` value.
   * @param m32 the `m32` value.
   * @param m33 the `m33` value.
   * @param m34 the `m34` value.
   * @param m41 the `m41` value.
   * @param m42 the `m42` value.
   * @param m43 the `m43` value.
   * @param m44 the `m44` value.
   * @return the target matrix.
   */
  const writeValues = (
    target,
    m11,
    m12,
    m13,
    m14,
    m21,
    m22,
    m23,
    m24,
    m31,
    m32,
    m33,
    m34,
    m41,
    m42,
    m43,
    m44,
  ) => {
    target.m11 = m11;
    target.a = m11;
    target.m21 = m21;
    target.c = m21;
    target.m31 = m31;
    target.m41 = m41;
    target.e = m41;
    target.m12 = m12;
    target.b = m12;
    target.m22 = m22;
    target.d = m22;
    target.m32 = m32;
    target.m42 = m42;
    target.f = m42;
    target.m13 = m13;
    target.m23 = m23;
    target.m33 = m33;
    target.m43 = m43;
    target.m14 = m14;
    target.m24 = m24;
    target.m34 = m34;
    target.m44 = m44;
    return target;
  };
  /**
   * Creates a new mutable `CSSMatrix` instance given the 16 values of the matrix.
   * This internal helper skips the validation and intermediate array steps of
   * `fromArray` and is used by the fast paths of the library.
   *
   * @param m11 the `m11` value.
   * @param m12 the `m12` value.
   * @param m13 the `m13` value.
   * @param m14 the `m14` value.
   * @param m21 the `m21` value.
   * @param m22 the `m22` value.
   * @param m23 the `m23` value.
   * @param m24 the `m24` value.
   * @param m31 the `m31` value.
   * @param m32 the `m32` value.
   * @param m33 the `m33` value.
   * @param m34 the `m34` value.
   * @param m41 the `m41` value.
   * @param m42 the `m42` value.
   * @param m43 the `m43` value.
   * @param m44 the `m44` value.
   * @return the resulted matrix.
   */
  const fromValues = (
    m11,
    m12,
    m13,
    m14,
    m21,
    m22,
    m23,
    m24,
    m31,
    m32,
    m33,
    m34,
    m41,
    m42,
    m43,
    m44,
  ) => {
    return writeValues(
      new CSSMatrix(),
      m11,
      m12,
      m13,
      m14,
      m21,
      m22,
      m23,
      m24,
      m31,
      m32,
      m33,
      m34,
      m41,
      m42,
      m43,
      m44,
    );
  };
  /**
   * Creates a new mutable `CSSMatrix` instance given an existing matrix or a
   * `DOMMatrix` instance which provides the values for its properties.
   *
   * @param m the source matrix to feed values from.
   * @param target an optional matrix instance to write the values into; when omitted
   * a new matrix is returned. Used internally by `setMatrixValue` to mutate in place.
   * @return the resulted matrix.
   */
  const fromMatrix = (m, target) => {
    if (isCompatibleObject(m))
      return writeValues(
        target !== null && target !== void 0 ? target : new CSSMatrix(),
        m.m11,
        m.m12,
        m.m13,
        m.m14,
        m.m21,
        m.m22,
        m.m23,
        m.m24,
        m.m31,
        m.m32,
        m.m33,
        m.m34,
        m.m41,
        m.m42,
        m.m43,
        m.m44,
      );
    throw TypeError(
      `CSSMatrix: "${JSON.stringify(m)}" is not a DOMMatrix / CSSMatrix / JSON compatible object.`,
    );
  };
  /** The CSS angle units and their conversion factor to degrees. */
  const angleUnits = {
    deg: 1,
    grad: 0.9,
    rad: 180 / Math.PI,
    turn: 360,
  };
  /**
   * Parses a transform function argument, converting the CSS angle units
   * (`deg`, `grad`, `rad` and `turn`) to degrees; any other unit keeps its
   * numeric value.
   */
  const parseComponent = (raw) => {
    const match = /^(.*?)(deg|grad|rad|turn)$/i.exec(raw);
    if (!match) return parseFloat(raw);
    const value = parseFloat(match[1]);
    return Number.isNaN(value) ? NaN : value * angleUnits[match[2].toLowerCase()];
  };
  /** Tells if a parsed argument is a usable number, zero included. */
  const isNumber = (value) => typeof value === "number" && !Number.isNaN(value);
  /**
   * Creates a new mutable `CSSMatrix` given any valid CSS transform string,
   * or what we call `TransformList`:
   *
   * * `matrix(a, b, c, d, e, f)` - valid matrix() transform function
   * * `matrix3d(m11, m12, m13, ...m44)` - valid matrix3d() transform function
   * * `translate(tx, ty) rotateX(alpha)` - any valid transform function(s)
   *
   * Angle arguments accept the `deg`, `grad`, `rad` and `turn` units.
   *
   * @copyright thednp © 2021
   *
   * @param source valid CSS transform string syntax.
   * @return the resulted matrix.
   */
  const fromString = (source) => {
    if (typeof source !== "string")
      throw TypeError(`CSSMatrix: "${JSON.stringify(source)}" is not a string.`);
    const str = String(source).replace(/\s/g, "");
    const m = new CSSMatrix();
    const invalidStringError = `CSSMatrix: invalid transform string "${source}"`;
    const transformFn = /([\w-]+)\(([^)]*)\)/g;
    let consumed = 0;
    let match;
    while ((match = transformFn.exec(str))) {
      const prop = match[1];
      const value = match[2];
      consumed += match[0].length;
      if (!value) throw TypeError(invalidStringError);
      const components = value.split(",").map(parseComponent);
      const [x, y, z, a] = components;
      const xyz = [x, y, z];
      const xyza = [x, y, z, a];
      if (prop === "perspective" && isNumber(x) && [y, z].every((n) => n === void 0)) {
        if (x < 0) throw TypeError(invalidStringError);
        m.m34 = -1 / Math.max(x, 1);
      } else if (
        prop.includes("matrix") &&
        [6, 16].includes(components.length) &&
        components.every((n) => !Number.isNaN(+n))
      ) {
        const values = components.map((n) => (Math.abs(n) < 1e-6 ? 0 : n));
        m.multiplySelf(fromArray(values));
      } else if (prop === "translate3d" && xyz.every(isNumber)) m.translateSelf(x, y, z);
      else if (prop === "translate" && isNumber(x) && (y === void 0 || isNumber(y)) && z === void 0)
        m.translateSelf(x, y !== null && y !== void 0 ? y : 0, 0);
      else if (prop === "rotate3d" && xyza.every(isNumber)) m.rotateAxisAngleSelf(x, y, z, a);
      else if (prop === "rotate" && isNumber(x) && [y, z].every((n) => n === void 0))
        m.rotateSelf(0, 0, x);
      else if (prop === "scale3d" && xyz.every(isNumber)) m.scaleSelf(x, y, z);
      else if (prop === "scale" && isNumber(x) && (y === void 0 || isNumber(y)) && z === void 0)
        m.scaleSelf(x, y !== null && y !== void 0 ? y : x, 1);
      else if (prop === "skew" && isNumber(x) && (y === void 0 || isNumber(y)) && z === void 0)
        m.skewSelf(x, y !== null && y !== void 0 ? y : 0);
      else if (
        ["translate", "rotate", "scale", "skew"].some((p) => prop.includes(p)) &&
        /[XYZ]/.test(prop) &&
        isNumber(x) &&
        [y, z].every((n) => n === void 0)
      ) {
        if ("skewX" === prop || "skewY" === prop)
          m["skewX" === prop ? "skewXSelf" : "skewYSelf"](x);
        else {
          const fn = prop.replace(/[XYZ]/, "");
          const axis = prop.replace(fn, "");
          const idx = ["X", "Y", "Z"].indexOf(axis);
          const def = fn === "scale" ? 1 : 0;
          const method = fn + "Self";
          const axeValues = [idx === 0 ? x : def, idx === 1 ? x : def, idx === 2 ? x : def];
          m[method](...axeValues);
        }
      } else throw TypeError(invalidStringError);
    }
    if (consumed !== str.length) throw TypeError(invalidStringError);
    return m;
  };
  /**
   * Returns an *Array* containing elements which comprise the matrix.
   * The method can return either the 16 elements or the 6 elements
   * depending on the value of the `is2D` parameter.
   *
   * @param m the source matrix to feed values from.
   * @param is2D *Array* representation of the matrix
   * @return an *Array* representation of the matrix
   */
  const toArray = (m, is2D) => {
    if (is2D) return [m.a, m.b, m.c, m.d, m.e, m.f];
    return [
      m.m11,
      m.m12,
      m.m13,
      m.m14,
      m.m21,
      m.m22,
      m.m23,
      m.m24,
      m.m31,
      m.m32,
      m.m33,
      m.m34,
      m.m41,
      m.m42,
      m.m43,
      m.m44,
    ];
  };
  /**
   * Creates a new `CSSMatrix` for the translation matrix and returns it.
   * This method is equivalent to the CSS `translate3d()` function.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate3d
   *
   * @param x the `x-axis` position.
   * @param y the `y-axis` position.
   * @param z the `z-axis` position.
   * @return the resulted matrix.
   */
  const Translate = (x, y, z) => {
    const m = new CSSMatrix();
    m.m41 = x;
    m.e = x;
    m.m42 = y;
    m.f = y;
    m.m43 = z;
    return m;
  };
  /**
   * Creates a new `CSSMatrix` for the rotation matrix and returns it.
   *
   * http://en.wikipedia.org/wiki/Rotation_matrix
   *
   * @param rx the `x-axis` rotation.
   * @param ry the `y-axis` rotation.
   * @param rz the `z-axis` rotation.
   * @return the resulted matrix.
   */
  const Rotate = (rx, ry, rz) => {
    const m = new CSSMatrix();
    const degToRad = Math.PI / 180;
    const radX = rx * degToRad;
    const radY = ry * degToRad;
    const radZ = rz * degToRad;
    const cosx = Math.cos(radX);
    const sinx = -Math.sin(radX);
    const cosy = Math.cos(radY);
    const siny = -Math.sin(radY);
    const cosz = Math.cos(radZ);
    const sinz = -Math.sin(radZ);
    const m11 = cosy * cosz;
    const m12 = -cosy * sinz;
    m.m11 = m11;
    m.a = m11;
    m.m12 = m12;
    m.b = m12;
    m.m13 = siny;
    const m21 = sinx * siny * cosz + cosx * sinz;
    m.m21 = m21;
    m.c = m21;
    const m22 = cosx * cosz - sinx * siny * sinz;
    m.m22 = m22;
    m.d = m22;
    m.m23 = -sinx * cosy;
    m.m31 = sinx * sinz - cosx * siny * cosz;
    m.m32 = sinx * cosz + cosx * siny * sinz;
    m.m33 = cosx * cosy;
    return m;
  };
  /**
   * Creates a new `CSSMatrix` for the rotation matrix and returns it.
   * This method is equivalent to the CSS `rotate3d()` function.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/rotate3d
   *
   * @param x the `x-axis` vector length.
   * @param y the `y-axis` vector length.
   * @param z the `z-axis` vector length.
   * @param alpha the value in degrees of the rotation.
   * @return the resulted matrix.
   */
  const RotateAxisAngle = (x = 0, y = 0, z = 0, alpha = 0) => {
    const m = new CSSMatrix();
    const length = Math.sqrt(x * x + y * y + z * z);
    if (length === 0) return m;
    const X = x / length;
    const Y = y / length;
    const Z = z / length;
    const angle = alpha * (Math.PI / 360);
    const sinA = Math.sin(angle);
    const cosA = Math.cos(angle);
    const sinA2 = sinA * sinA;
    const x2 = X * X;
    const y2 = Y * Y;
    const z2 = Z * Z;
    const m11 = 1 - 2 * (y2 + z2) * sinA2;
    m.m11 = m11;
    m.a = m11;
    const m12 = 2 * (X * Y * sinA2 + Z * sinA * cosA);
    m.m12 = m12;
    m.b = m12;
    m.m13 = 2 * (X * Z * sinA2 - Y * sinA * cosA);
    const m21 = 2 * (Y * X * sinA2 - Z * sinA * cosA);
    m.m21 = m21;
    m.c = m21;
    const m22 = 1 - 2 * (z2 + x2) * sinA2;
    m.m22 = m22;
    m.d = m22;
    m.m23 = 2 * (Y * Z * sinA2 + X * sinA * cosA);
    m.m31 = 2 * (Z * X * sinA2 + Y * sinA * cosA);
    m.m32 = 2 * (Z * Y * sinA2 - X * sinA * cosA);
    m.m33 = 1 - 2 * (x2 + y2) * sinA2;
    return m;
  };
  /**
   * Creates a new `CSSMatrix` for the scale matrix and returns it.
   * This method is equivalent to the CSS `scale3d()` function, except it doesn't
   * accept {x, y, z} transform origin parameters.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/scale3d
   *
   * @param x the `x-axis` scale.
   * @param y the `y-axis` scale.
   * @param z the `z-axis` scale.
   * @return the resulted matrix.
   */
  const Scale = (x, y, z) => {
    const m = new CSSMatrix();
    m.m11 = x;
    m.a = x;
    m.m22 = y;
    m.d = y;
    m.m33 = z;
    return m;
  };
  /**
   * Creates a new `CSSMatrix` for the shear of both the `x-axis` and`y-axis`
   * matrix and returns it. This method is equivalent to the CSS `skew()` function.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/skew
   *
   * @param angleX the X-angle in degrees.
   * @param angleY the Y-angle in degrees.
   * @return the resulted matrix.
   */
  const Skew = (angleX, angleY) => {
    const m = new CSSMatrix();
    if (angleX) {
      const radX = (angleX * Math.PI) / 180;
      const tX = Math.tan(radX);
      m.m21 = tX;
      m.c = tX;
    }
    if (angleY) {
      const radY = (angleY * Math.PI) / 180;
      const tY = Math.tan(radY);
      m.m12 = tY;
      m.b = tY;
    }
    return m;
  };
  /**
   * Creates a new `CSSMatrix` for the shear of the `x-axis` rotation matrix and
   * returns it. This method is equivalent to the CSS `skewX()` function.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/skewX
   *
   * @param angle the angle in degrees.
   * @return the resulted matrix.
   */
  const SkewX = (angle) => {
    return Skew(angle, 0);
  };
  /**
   * Creates a new `CSSMatrix` for the shear of the `y-axis` rotation matrix and
   * returns it. This method is equivalent to the CSS `skewY()` function.
   *
   * https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/skewY
   *
   * @param angle the angle in degrees.
   * @return the resulted matrix.
   */
  const SkewY = (angle) => {
    return Skew(0, angle);
  };
  /**
   * Computes the multiplication of two matrixes and stores the result into the
   * third matrix argument, which is also returned. Both source matrixes are
   * not changed.
   *
   * @param m1 the first matrix.
   * @param m2 the second matrix.
   * @param m the matrix to store the result into.
   * @return the resulted matrix.
   */
  const multiplyInto = (m1, m2, m) => {
    const m11 = m2.m11 * m1.m11 + m2.m12 * m1.m21 + m2.m13 * m1.m31 + m2.m14 * m1.m41;
    const m12 = m2.m11 * m1.m12 + m2.m12 * m1.m22 + m2.m13 * m1.m32 + m2.m14 * m1.m42;
    const m13 = m2.m11 * m1.m13 + m2.m12 * m1.m23 + m2.m13 * m1.m33 + m2.m14 * m1.m43;
    const m14 = m2.m11 * m1.m14 + m2.m12 * m1.m24 + m2.m13 * m1.m34 + m2.m14 * m1.m44;
    const m21 = m2.m21 * m1.m11 + m2.m22 * m1.m21 + m2.m23 * m1.m31 + m2.m24 * m1.m41;
    const m22 = m2.m21 * m1.m12 + m2.m22 * m1.m22 + m2.m23 * m1.m32 + m2.m24 * m1.m42;
    const m23 = m2.m21 * m1.m13 + m2.m22 * m1.m23 + m2.m23 * m1.m33 + m2.m24 * m1.m43;
    const m24 = m2.m21 * m1.m14 + m2.m22 * m1.m24 + m2.m23 * m1.m34 + m2.m24 * m1.m44;
    const m31 = m2.m31 * m1.m11 + m2.m32 * m1.m21 + m2.m33 * m1.m31 + m2.m34 * m1.m41;
    const m32 = m2.m31 * m1.m12 + m2.m32 * m1.m22 + m2.m33 * m1.m32 + m2.m34 * m1.m42;
    const m33 = m2.m31 * m1.m13 + m2.m32 * m1.m23 + m2.m33 * m1.m33 + m2.m34 * m1.m43;
    const m34 = m2.m31 * m1.m14 + m2.m32 * m1.m24 + m2.m33 * m1.m34 + m2.m34 * m1.m44;
    const m41 = m2.m41 * m1.m11 + m2.m42 * m1.m21 + m2.m43 * m1.m31 + m2.m44 * m1.m41;
    const m42 = m2.m41 * m1.m12 + m2.m42 * m1.m22 + m2.m43 * m1.m32 + m2.m44 * m1.m42;
    const m43 = m2.m41 * m1.m13 + m2.m42 * m1.m23 + m2.m43 * m1.m33 + m2.m44 * m1.m43;
    const m44 = m2.m41 * m1.m14 + m2.m42 * m1.m24 + m2.m43 * m1.m34 + m2.m44 * m1.m44;
    m.m11 = m11;
    m.a = m11;
    m.m21 = m21;
    m.c = m21;
    m.m31 = m31;
    m.m41 = m41;
    m.e = m41;
    m.m12 = m12;
    m.b = m12;
    m.m22 = m22;
    m.d = m22;
    m.m32 = m32;
    m.m42 = m42;
    m.f = m42;
    m.m13 = m13;
    m.m23 = m23;
    m.m33 = m33;
    m.m43 = m43;
    m.m14 = m14;
    m.m24 = m24;
    m.m34 = m34;
    m.m44 = m44;
    return m;
  };
  /**
   * Creates a new `CSSMatrix` resulted from the multiplication of two matrixes
   * and returns it. Both matrixes are not changed.
   *
   * @param m1 the first matrix.
   * @param m2 the second matrix.
   * @return the resulted matrix.
   */
  const Multiply = (m1, m2) => {
    return multiplyInto(m1, m2, new CSSMatrix());
  };
  /**
   * Creates and returns a new `DOMMatrix` compatible instance
   * with equivalent instance methods.
   *
   * @class CSSMatrix
   *
   * @author thednp <https://github.com/thednp>
   * @link homepage <https://thednp.github.io/dommatrix/>
   * @see https://developer.mozilla.org/en-US/docs/Web/API/DOMMatrix
   */
  var CSSMatrix =
    ((_Class$1 = class CSSMatrix {
      /**
       * @constructor
       * @param init accepts all parameter configurations:
       * * valid CSS transform string,
       * * CSSMatrix/DOMMatrix instance,
       * * a 6/16 elements *Array*.
       */
      constructor(init) {
        if (init) {
          if (typeof init === "string" && init.length && init !== "none") return fromString(init);
          if (Array.isArray(init) || init instanceof Float64Array || init instanceof Float32Array)
            return fromArray(init);
          if (typeof init === "object") return fromMatrix(init);
        }
        this.a = 1;
        this.b = 0;
        this.c = 0;
        this.d = 1;
        this.e = 0;
        this.f = 0;
        this.m11 = 1;
        this.m12 = 0;
        this.m13 = 0;
        this.m14 = 0;
        this.m21 = 0;
        this.m22 = 1;
        this.m23 = 0;
        this.m24 = 0;
        this.m31 = 0;
        this.m32 = 0;
        this.m33 = 1;
        this.m34 = 0;
        this.m41 = 0;
        this.m42 = 0;
        this.m43 = 0;
        this.m44 = 1;
        return this;
      }
      /**
       * A `Boolean` whose value is `true` if the matrix is the identity matrix. The identity
       * matrix is one in which every value is 0 except those on the main diagonal from top-left
       * to bottom-right corner (in other words, where the offsets in each direction are equal).
       *
       * @return the current property value
       */
      get isIdentity() {
        return (
          this.m11 === 1 &&
          this.m12 === 0 &&
          this.m13 === 0 &&
          this.m14 === 0 &&
          this.m21 === 0 &&
          this.m22 === 1 &&
          this.m23 === 0 &&
          this.m24 === 0 &&
          this.m31 === 0 &&
          this.m32 === 0 &&
          this.m33 === 1 &&
          this.m34 === 0 &&
          this.m41 === 0 &&
          this.m42 === 0 &&
          this.m43 === 0 &&
          this.m44 === 1
        );
      }
      /**
       * A `Boolean` flag whose value is `true` if the matrix was initialized as a 2D matrix
       * and `false` if the matrix is 3D.
       *
       * @return the current property value
       */
      get is2D() {
        return (
          this.m31 === 0 &&
          this.m32 === 0 &&
          this.m33 === 1 &&
          this.m34 === 0 &&
          this.m43 === 0 &&
          this.m44 === 1
        );
      }
      /**
       * The `setMatrixValue` method replaces the existing matrix with one computed
       * in the browser. EG: `matrix(1,0.25,-0.25,1,0,0)`
       *
       * The method accepts any *Array* values, the result of
       * `DOMMatrix` instance method `toFloat64Array()` / `toFloat32Array()` calls
       * or `CSSMatrix` instance method `toArray()`.
       *
       * This method expects valid *matrix()* / *matrix3d()* string values, as well
       * as other transform functions like *translateX(10px)*.
       *
       * The matrix is mutated in place (the same instance is returned), matching
       * the behavior of the native `DOMMatrix.setMatrixValue()`.
       *
       * @param source
       * @return the current matrix instance
       */
      setMatrixValue(source) {
        if (typeof source === "string" && source.length && source !== "none") {
          const m = fromString(source);
          return writeValues(
            this,
            m.m11,
            m.m12,
            m.m13,
            m.m14,
            m.m21,
            m.m22,
            m.m23,
            m.m24,
            m.m31,
            m.m32,
            m.m33,
            m.m34,
            m.m41,
            m.m42,
            m.m43,
            m.m44,
          );
        }
        if (
          Array.isArray(source) ||
          source instanceof Float64Array ||
          source instanceof Float32Array
        )
          return fromArray(source, this);
        if (typeof source === "object") return fromMatrix(source, this);
        return this;
      }
      /**
       * Returns a *Float32Array* containing elements which comprise the matrix.
       * The method can return either the 16 elements or the 6 elements
       * depending on the value of the `is2D` parameter.
       *
       * @param is2D *Array* representation of the matrix
       * @return an *Array* representation of the matrix
       */
      toFloat32Array(is2D) {
        return is2D
          ? new Float32Array([this.a, this.b, this.c, this.d, this.e, this.f])
          : new Float32Array([
              this.m11,
              this.m12,
              this.m13,
              this.m14,
              this.m21,
              this.m22,
              this.m23,
              this.m24,
              this.m31,
              this.m32,
              this.m33,
              this.m34,
              this.m41,
              this.m42,
              this.m43,
              this.m44,
            ]);
      }
      /**
       * Returns a *Float64Array* containing elements which comprise the matrix.
       * The method can return either the 16 elements or the 6 elements
       * depending on the value of the `is2D` parameter.
       *
       * @param is2D *Array* representation of the matrix
       * @return an *Array* representation of the matrix
       */
      toFloat64Array(is2D) {
        return is2D
          ? new Float64Array([this.a, this.b, this.c, this.d, this.e, this.f])
          : new Float64Array([
              this.m11,
              this.m12,
              this.m13,
              this.m14,
              this.m21,
              this.m22,
              this.m23,
              this.m24,
              this.m31,
              this.m32,
              this.m33,
              this.m34,
              this.m41,
              this.m42,
              this.m43,
              this.m44,
            ]);
      }
      /**
       * Creates and returns a string representation of the matrix in `CSS` matrix syntax,
       * using the appropriate `CSS` matrix notation.
       *
       * matrix3d *matrix3d(m11, m12, m13, m14, m21, ...)*
       * matrix *matrix(a, b, c, d, e, f)*
       *
       * @return a string representation of the matrix
       */
      toString() {
        const { is2D } = this;
        const values = this.toFloat64Array(is2D).join(", ");
        return `${is2D ? "matrix" : "matrix3d"}(${values})`;
      }
      /**
       * Returns a JSON representation of the `CSSMatrix` instance, a standard *Object*
       * that includes `{a,b,c,d,e,f}` and `{m11,m12,m13,..m44}` properties as well
       * as the `is2D` & `isIdentity` properties.
       *
       * The result can also be used as a second parameter for the `fromMatrix` static method
       * to load values into another matrix instance.
       *
       * @return an *Object* with all matrix values.
       */
      toJSON() {
        const { is2D, isIdentity } = this;
        return {
          a: this.a,
          b: this.b,
          c: this.c,
          d: this.d,
          e: this.e,
          f: this.f,
          m11: this.m11,
          m12: this.m12,
          m13: this.m13,
          m14: this.m14,
          m21: this.m21,
          m22: this.m22,
          m23: this.m23,
          m24: this.m24,
          m31: this.m31,
          m32: this.m32,
          m33: this.m33,
          m34: this.m34,
          m41: this.m41,
          m42: this.m42,
          m43: this.m43,
          m44: this.m44,
          is2D,
          isIdentity,
        };
      }
      /**
       * The Multiply method returns a new CSSMatrix which is the result of this
       * matrix multiplied by the passed matrix, with the passed matrix to the right.
       * This matrix is not modified.
       *
       * @param m2 CSSMatrix
       * @return The resulted matrix.
       */
      multiply(m2) {
        return Multiply(this, m2);
      }
      /**
       * The translate method returns a new matrix which is this matrix post
       * multiplied by a translation matrix containing the passed values. If the z
       * component is undefined, a 0 value is used in its place. This matrix is not
       * modified.
       *
       * @param x X component of the translation value.
       * @param y Y component of the translation value.
       * @param z Z component of the translation value.
       * @return The resulted matrix
       */
      translate(x, y, z) {
        const ty = y !== null && y !== void 0 ? y : 0;
        const tz = z !== null && z !== void 0 ? z : 0;
        const { m11, m12, m13, m14, m21, m22, m23, m24, m31, m32, m33, m34, m41, m42, m43, m44 } =
          this;
        const n41 = x * m11 + ty * m21 + tz * m31 + m41;
        const n42 = x * m12 + ty * m22 + tz * m32 + m42;
        const n43 = x * m13 + ty * m23 + tz * m33 + m43;
        const n44 = x * m14 + ty * m24 + tz * m34 + m44;
        return fromValues(
          m11,
          m12,
          m13,
          m14,
          m21,
          m22,
          m23,
          m24,
          m31,
          m32,
          m33,
          m34,
          n41,
          n42,
          n43,
          n44,
        );
      }
      /**
       * The scale method returns a new matrix which is this matrix post multiplied by
       * a scale matrix containing the passed values. If the z component is undefined,
       * a 1 value is used in its place. If the y component is undefined, the x
       * component value is used in its place. This matrix is not modified.
       *
       * @param x The X component of the scale value.
       * @param y The Y component of the scale value.
       * @param z The Z component of the scale value.
       * @return The resulted matrix
       */
      scale(x, y, z) {
        const sy = y !== null && y !== void 0 ? y : x;
        const sz = z !== null && z !== void 0 ? z : 1;
        const { m41, m42, m43, m44 } = this;
        return fromValues(
          this.m11 * x,
          this.m12 * x,
          this.m13 * x,
          this.m14 * x,
          this.m21 * sy,
          this.m22 * sy,
          this.m23 * sy,
          this.m24 * sy,
          this.m31 * sz,
          this.m32 * sz,
          this.m33 * sz,
          this.m34 * sz,
          m41,
          m42,
          m43,
          m44,
        );
      }
      /**
       * The rotate method returns a new matrix which is this matrix post multiplied
       * by each of 3 rotation matrices about the major axes, first X, then Y, then Z.
       * If the y and z components are undefined, the x value is used to rotate the
       * object about the z axis, as though the vector (0,0,x) were passed. All
       * rotation values are in degrees. This matrix is not modified.
       *
       * @param rx The X component of the rotation, or Z if Y and Z are null.
       * @param ry The (optional) Y component of the rotation value.
       * @param rz The (optional) Z component of the rotation value.
       * @return The resulted matrix
       */
      rotate(rx, ry, rz) {
        let RX = rx;
        let RY = ry || 0;
        let RZ = rz || 0;
        if (typeof rx === "number" && typeof ry === "undefined" && typeof rz === "undefined") {
          RZ = RX;
          RX = 0;
          RY = 0;
        }
        return this.multiply(Rotate(RX, RY, RZ));
      }
      /**
       * The rotateAxisAngle method returns a new matrix which is this matrix post
       * multiplied by a rotation matrix with the given axis and `angle`. The right-hand
       * rule is used to determine the direction of rotation. All rotation values are
       * in degrees. This matrix is not modified.
       *
       * @param x The X component of the axis vector.
       * @param y The Y component of the axis vector.
       * @param z The Z component of the axis vector.
       * @param angle The angle of rotation about the axis vector, in degrees.
       * @return The resulted matrix
       */
      rotateAxisAngle(x = 0, y = 0, z = 0, angle = 0) {
        if ([x, y, z, angle].some((n) => !Number.isFinite(n)))
          throw new TypeError("CSSMatrix: expecting 4 values");
        if (Math.sqrt(x * x + y * y + z * z) === 0) return fromMatrix(this);
        return this.multiply(RotateAxisAngle(x, y, z, angle));
      }
      /**
       * Specifies a skew transformation along the `x-axis` by the given angle.
       * This matrix is not modified.
       *
       * @param angle The angle amount in degrees to skew.
       * @return The resulted matrix
       */
      skewX(angle) {
        return this.skew(angle, 0);
      }
      /**
       * Specifies a skew transformation along the `y-axis` by the given angle.
       * This matrix is not modified.
       *
       * @param angle The angle amount in degrees to skew.
       * @return The resulted matrix
       */
      skewY(angle) {
        return this.skew(0, angle);
      }
      /**
       * Specifies a skew transformation along both the `x-axis` and `y-axis`.
       * This matrix is not modified.
       *
       * @param angleX The X-angle amount in degrees to skew.
       * @param angleY The angle amount in degrees to skew.
       * @return The resulted matrix
       */
      skew(angleX, angleY) {
        const tX = angleX ? Math.tan((angleX * Math.PI) / 180) : 0;
        const tY = angleY ? Math.tan((angleY * Math.PI) / 180) : 0;
        const { m11, m12, m13, m14, m21, m22, m23, m24 } = this;
        return fromValues(
          m11 + tY * m21,
          m12 + tY * m22,
          m13 + tY * m23,
          m14 + tY * m24,
          tX * m11 + m21,
          tX * m12 + m22,
          tX * m13 + m23,
          tX * m14 + m24,
          this.m31,
          this.m32,
          this.m33,
          this.m34,
          this.m41,
          this.m42,
          this.m43,
          this.m44,
        );
      }
      /**
       * Modifies the current matrix by post-multiplying it with another matrix.
       * This is the mutable version of multiply().
       *
       * @param m2 The matrix to multiply with
       * @return this matrix (modified)
       */
      multiplySelf(m2) {
        multiplyInto(this, m2, this);
        return this;
      }
      /**
       * Modifies the current matrix by post-multiplying it with a translation matrix.
       * This is the mutable version of translate().
       *
       * @param x X component of the translation value.
       * @param y Y component of the translation value.
       * @param z Z component of the translation value.
       * @return this matrix (modified)
       */
      translateSelf(x, y, z) {
        const ty = y !== null && y !== void 0 ? y : 0;
        const tz = z !== null && z !== void 0 ? z : 0;
        const { m11, m12, m13, m14, m21, m22, m23, m24, m31, m32, m33, m34, m41, m42, m43, m44 } =
          this;
        const n41 = x * m11 + ty * m21 + tz * m31 + m41;
        const n42 = x * m12 + ty * m22 + tz * m32 + m42;
        const n43 = x * m13 + ty * m23 + tz * m33 + m43;
        const n44 = x * m14 + ty * m24 + tz * m34 + m44;
        this.m41 = n41;
        this.e = n41;
        this.m42 = n42;
        this.f = n42;
        this.m43 = n43;
        this.m44 = n44;
        return this;
      }
      /**
       * Modifies the current matrix by post-multiplying it with a scale matrix.
       * This is the mutable version of scale().
       *
       * @param x The X component of the scale value.
       * @param y The Y component of the scale value.
       * @param z The Z component of the scale value.
       * @return this matrix (modified)
       */
      scaleSelf(x, y, z) {
        const sy = y !== null && y !== void 0 ? y : x;
        const sz = z !== null && z !== void 0 ? z : 1;
        this.m11 *= x;
        this.a *= x;
        this.m12 *= x;
        this.b *= x;
        this.m13 *= x;
        this.m14 *= x;
        this.m21 *= sy;
        this.c *= sy;
        this.m22 *= sy;
        this.d *= sy;
        this.m23 *= sy;
        this.m24 *= sy;
        this.m31 *= sz;
        this.m32 *= sz;
        this.m33 *= sz;
        this.m34 *= sz;
        return this;
      }
      /**
       * Modifies the current matrix by post-multiplying it with a rotation matrix.
       * This is the mutable version of rotate().
       *
       * @param rx The X component of the rotation, or Z if Y and Z are null.
       * @param ry The (optional) Y component of the rotation value.
       * @param rz The (optional) Z component of the rotation value.
       * @return this matrix (modified)
       */
      rotateSelf(rx, ry, rz) {
        let RX = rx;
        let RY = ry || 0;
        let RZ = rz || 0;
        if (typeof rx === "number" && typeof ry === "undefined" && typeof rz === "undefined") {
          RZ = RX;
          RX = 0;
          RY = 0;
        }
        return this.multiplySelf(Rotate(RX, RY, RZ));
      }
      /**
       * Modifies the current matrix by post-multiplying it with a rotation matrix
       * with the given axis and angle.
       * This is the mutable version of rotateAxisAngle().
       *
       * @param x The X component of the axis vector.
       * @param y The Y component of the axis vector.
       * @param z The Z component of the axis vector.
       * @param angle The angle of rotation about the axis vector, in degrees.
       * @return this matrix (modified)
       */
      rotateAxisAngleSelf(x = 0, y = 0, z = 0, angle = 0) {
        if ([x, y, z, angle].some((n) => !Number.isFinite(n)))
          throw new TypeError("CSSMatrix: expecting 4 values");
        if (Math.sqrt(x * x + y * y + z * z) === 0) return this;
        return this.multiplySelf(RotateAxisAngle(x, y, z, angle));
      }
      /**
       * Modifies the current matrix by post-multiplying it with a skewX matrix.
       * This is the mutable version of skewX().
       *
       * @param angle The angle amount in degrees to skew.
       * @return this matrix (modified)
       */
      skewXSelf(angle) {
        return this.skewSelf(angle, 0);
      }
      /**
       * Modifies the current matrix by post-multiplying it with a skewY matrix.
       * This is the mutable version of skewY().
       *
       * @param angle The angle amount in degrees to skew.
       * @return this matrix (modified)
       */
      skewYSelf(angle) {
        return this.skewSelf(0, angle);
      }
      /**
       * Modifies the current matrix by post-multiplying it with a skew matrix.
       * This is the mutable version of skew().
       *
       * @param angleX The X-angle amount in degrees to skew.
       * @param angleY The Y-angle amount in degrees to skew.
       * @return this matrix (modified)
       */
      skewSelf(angleX, angleY) {
        const tX = angleX ? Math.tan((angleX * Math.PI) / 180) : 0;
        const tY = angleY ? Math.tan((angleY * Math.PI) / 180) : 0;
        const { m11, m12, m13, m14, m21, m22, m23, m24 } = this;
        const n11 = m11 + tY * m21;
        const n12 = m12 + tY * m22;
        const n13 = m13 + tY * m23;
        const n14 = m14 + tY * m24;
        const n21 = tX * m11 + m21;
        const n22 = tX * m12 + m22;
        const n23 = tX * m13 + m23;
        const n24 = tX * m14 + m24;
        this.m11 = n11;
        this.a = n11;
        this.m12 = n12;
        this.b = n12;
        this.m13 = n13;
        this.m14 = n14;
        this.m21 = n21;
        this.c = n21;
        this.m22 = n22;
        this.d = n22;
        this.m23 = n23;
        this.m24 = n24;
        return this;
      }
      /**
       * Transforms a specified vector using the matrix, returning a new
       * {x,y,z,w} Tuple *Object* comprising the transformed vector.
       * Neither the matrix nor the original vector are altered.
       *
       * The method is equivalent with `transformPoint()` method
       * of the `DOMMatrix` constructor.
       *
       * @param t Tuple with `{x,y,z,w}` components
       * @return the resulting Tuple
       */
      transformPoint(t) {
        const x = this.m11 * t.x + this.m21 * t.y + this.m31 * t.z + this.m41 * t.w;
        const y = this.m12 * t.x + this.m22 * t.y + this.m32 * t.z + this.m42 * t.w;
        const z = this.m13 * t.x + this.m23 * t.y + this.m33 * t.z + this.m43 * t.w;
        const w = this.m14 * t.x + this.m24 * t.y + this.m34 * t.z + this.m44 * t.w;
        return typeof DOMPoint !== "undefined" && t instanceof DOMPoint
          ? new DOMPoint(x, y, z, w)
          : {
              x,
              y,
              z,
              w,
            };
      }
    }),
    _defineProperty(_Class$1, "version", version$2),
    _defineProperty(_Class$1, "Translate", Translate),
    _defineProperty(_Class$1, "Rotate", Rotate),
    _defineProperty(_Class$1, "RotateAxisAngle", RotateAxisAngle),
    _defineProperty(_Class$1, "Scale", Scale),
    _defineProperty(_Class$1, "SkewX", SkewX),
    _defineProperty(_Class$1, "SkewY", SkewY),
    _defineProperty(_Class$1, "Skew", Skew),
    _defineProperty(_Class$1, "Multiply", Multiply),
    _defineProperty(_Class$1, "fromArray", fromArray),
    _defineProperty(_Class$1, "fromMatrix", fromMatrix),
    _defineProperty(_Class$1, "fromString", fromString),
    _defineProperty(_Class$1, "toArray", toArray),
    _defineProperty(_Class$1, "isCompatibleArray", isCompatibleArray),
    _defineProperty(_Class$1, "isCompatibleObject", isCompatibleObject),
    _Class$1);
  // node_modules/.pnpm/svg-path-commander@2.4.3/node_modules/svg-path-commander/dist/index.js
  var _Class;
  var version$1 = "2.4.3";
  /**
   * Returns length for line segments (MoveTo, LineTo).
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the line segment length
   */
  const getLineLength = (x1, y1, x2, y2) => {
    const dx = x1 - x2;
    const dy = y1 - y2;
    return Math.sqrt(dx * dx + dy * dy);
  };
  /**
   * Returns a point along the line segments (MoveTo, LineTo).
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param distance the distance to point in [0-1] range
   * @returns the point at length
   */
  const getPointAtLineLength = (x1, y1, x2, y2, distance) => {
    let point = {
      x: x1,
      y: y1,
    };
    if (typeof distance === "number") {
      const length = getLineLength(x1, y1, x2, y2);
      if (distance <= 0)
        point = {
          x: x1,
          y: y1,
        };
      else if (distance >= length)
        point = {
          x: x2,
          y: y2,
        };
      else {
        const ratio = distance / length;
        point = {
          x: x1 + (x2 - x1) * ratio,
          y: y1 + (y2 - y1) * ratio,
        };
      }
    }
    return point;
  };
  /**
   * Returns bounding box for line segments (MoveTo, LineTo).
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the bounding box for line segments
   */
  const getLineBBox = (x1, y1, x2, y2) => {
    const { min, max } = Math;
    return [min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2)];
  };
  /** The tools for line segment computation. */
  const lineTools = {
    getLineBBox,
    getLineLength,
    getPointAtLineLength,
  };
  /**
   * Tools from bezier.js by Mike 'Pomax' Kamermans
   * @see https://github.com/Pomax/bezierjs
   */
  const Tvalues = [
    -0.06405689286260563, 0.06405689286260563, -0.1911188674736163, 0.1911188674736163,
    -0.3150426796961634, 0.3150426796961634, -0.4337935076260451, 0.4337935076260451,
    -0.5454214713888396, 0.5454214713888396, -0.6480936519369755, 0.6480936519369755,
    -0.7401241915785544, 0.7401241915785544, -0.820001985973903, 0.820001985973903,
    -0.8864155270044011, 0.8864155270044011, -0.9382745520027328, 0.9382745520027328,
    -0.9747285559713095, 0.9747285559713095, -0.9951872199970213, 0.9951872199970213,
  ];
  /** The weights for the 32-point Gauss-Legendre quadrature. */
  const Cvalues = [
    0.12793819534675216, 0.12793819534675216, 0.1258374563468283, 0.1258374563468283,
    0.12167047292780339, 0.12167047292780339, 0.1155056680537256, 0.1155056680537256,
    0.10744427011596563, 0.10744427011596563, 0.09761865210411388, 0.09761865210411388,
    0.08619016153195327, 0.08619016153195327, 0.0733464814110803, 0.0733464814110803,
    0.05929858491543678, 0.05929858491543678, 0.04427743881741981, 0.04427743881741981,
    0.028531388628933663, 0.028531388628933663, 0.0123412297999872, 0.0123412297999872,
  ];
  /**
   * @param points
   * @returns
   */
  const deriveBezier = (points) => {
    const dpoints = [];
    for (let p = points, d = p.length, c = d - 1; d > 1; d -= 1, c -= 1) {
      const list = [];
      for (let j = 0; j < c; j += 1)
        list.push({
          x: c * (p[j + 1].x - p[j].x),
          y: c * (p[j + 1].y - p[j].y),
          t: 0,
        });
      dpoints.push(list);
      p = list;
    }
    return dpoints;
  };
  /**
   * @param points
   * @param t
   */
  const computeBezier = (points, t) => {
    if (t === 0) {
      points[0].t = 0;
      return points[0];
    }
    const order = points.length - 1;
    if (t === 1) {
      points[order].t = 1;
      return points[order];
    }
    const mt = 1 - t;
    let p = points;
    if (order === 0) {
      points[0].t = t;
      return points[0];
    }
    if (order === 1)
      return {
        x: mt * p[0].x + t * p[1].x,
        y: mt * p[0].y + t * p[1].y,
        t,
      };
    const mt2 = mt * mt;
    const t2 = t * t;
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    if (order === 2) {
      p = [
        p[0],
        p[1],
        p[2],
        {
          x: 0,
          y: 0,
        },
      ];
      a = mt2;
      b = mt * t * 2;
      c = t2;
    } else if (order === 3) {
      a = mt2 * mt;
      b = mt2 * t * 3;
      c = mt * t2 * 3;
      d = t * t2;
    }
    return {
      x: a * p[0].x + b * p[1].x + c * p[2].x + d * p[3].x,
      y: a * p[0].y + b * p[1].y + c * p[2].y + d * p[3].y,
      t,
    };
  };
  /**
   * Calculates the speed (derivative magnitude) of a Bezier curve at parameter `t`.
   *
   * @param derivativeFn the curve derivative function
   * @param t the sampled point ratio in `[0-1]`
   * @returns the curve speed at parameter `t`
   */
  const calculateBezier = (derivativeFn, t) => {
    const d = derivativeFn(t);
    const l = d.x * d.x + d.y * d.y;
    return Math.sqrt(l);
  };
  /**
   * Returns the total arc length of a Bezier segment.
   *
   * @param derivativeFn the curve derivative function
   * @returns the total arc length
   */
  const bezierLength = (derivativeFn) => {
    return bezierLengthAtT(derivativeFn, 1);
  };
  /**
   * Returns the arc length of a Bezier segment from its start point
   * up to a given `t` ratio, by integrating the curve speed `|B'(t)|`
   * over the `[0, t]` interval with Gauss-Legendre quadrature.
   *
   * @param derivativeFn the curve derivative function
   * @param t the sampled point ratio in `[0-1]`
   * @returns the arc length up to parameter `t`
   */
  const bezierLengthAtT = (derivativeFn, t) => {
    const z = t / 2;
    const len = Tvalues.length;
    let sum = 0;
    for (let i = 0, tMid; i < len; i++) {
      tMid = z * Tvalues[i] + z;
      sum += Cvalues[i] * calculateBezier(derivativeFn, tMid);
    }
    return z * sum;
  };
  /**
   * Returns the speed of a Bezier segment at a given ratio, without allocating
   * a point for it.
   *
   * The quadrature of the length samples the speed of the curve at every one of
   * its points, and a point per sample is a lot of garbage for a long path. The
   * arithmetic is the one of `computeBezier`, so the length of a curve is the
   * same.
   *
   * @param points the control points of the derivative of the curve
   * @param t the sampled point ratio
   * @returns the speed of the curve at the ratio
   */
  const bezierSpeed = (points, t) => {
    const order = points.length - 1;
    const mt = 1 - t;
    if (order === 1) {
      const x = mt * points[0].x + t * points[1].x;
      const y = mt * points[0].y + t * points[1].y;
      return Math.sqrt(x * x + y * y);
    }
    if (order === 2) {
      const mt2 = mt * mt;
      const t2 = t * t;
      const a = mt2;
      const b = mt * t * 2;
      const c = t2;
      const x = a * points[0].x + b * points[1].x + c * points[2].x;
      const y = a * points[0].y + b * points[1].y + c * points[2].y;
      return Math.sqrt(x * x + y * y);
    }
    const d = computeBezier(points, t);
    return Math.sqrt(d.x * d.x + d.y * d.y);
  };
  /**
   * Returns the arc length of a Bezier segment from its start point
   * up to a given `t` ratio, from the control points of its derivative.
   *
   * The integration of the speed `|B'(t)|` over the `[0, t]` interval is done
   * with the Gauss-Legendre quadrature, and the speed is computed without
   * allocating a point for it.
   *
   * @param points the control points of the derivative of the curve
   * @param t the sampled point ratio in `[0-1]`
   * @returns the arc length up to parameter `t`
   */
  const bezierLengthAtPoints = (points, t) => {
    const z = t / 2;
    const len = Tvalues.length;
    let sum = 0;
    for (let i = 0, tMid; i < len; i++) {
      tMid = z * Tvalues[i] + z;
      sum += Cvalues[i] * bezierSpeed(points, tMid);
    }
    return z * sum;
  };
  /**
   * Builds the Bezier points array from a curve coordinates array.
   * @param curve cubic / quad bezier segment
   */
  const getBezierPoints = (curve) => {
    const points = [];
    for (let idx = 0, len = curve.length, step = 2; idx < len; idx += step)
      points.push({
        x: curve[idx],
        y: curve[idx + 1],
      });
    return points;
  };
  /**
   * Returns the arc length of a Bezier segment from its start point
   * up to a given `t` ratio, for the segment given by its coordinates.
   *
   * @param curve cubic / quad bezier segment
   * @param t the sampled point ratio in `[0-1]`
   * @returns the arc length up to parameter `t`
   */
  const getBezierLengthAtT = (curve, t) => {
    const dpoints = deriveBezier(getBezierPoints(curve));
    return bezierLengthAtPoints(dpoints[0], t);
  };
  /**
   * Returns the `t` parameter of a Bezier segment at which the cumulative
   * arc length equals the given `distance`, found by interval bisection.
   *
   * @param curve cubic / quad bezier segment
   * @param distance the distance along the segment in `[0, length]`
   * @returns the `t` parameter in `[0-1]`
   */
  const getTAtBezierLength = (curve, distance) => {
    const points = deriveBezier(getBezierPoints(curve))[0];
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 25; i += 1) {
      const mid = (lo + hi) / 2;
      if (bezierLengthAtPoints(points, mid) < distance) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  };
  /**
   * Returns the length of CubicBezier / Quad segment.
   * @param curve cubic / quad bezier segment
   */
  const getBezierLength = (curve) => {
    const points = getBezierPoints(curve);
    const dpoints = deriveBezier(points);
    return bezierLengthAtPoints(dpoints[0], 1);
  };
  /** The precision threshold to consider a cubic polynomial as quadratic. */
  const CBEZIER_MINMAX_EPSILON = 1e-8;
  /**
   * Returns the most extreme points in a Quad Bezier segment.
   * @param A an array which consist of X/Y values
   */
  const minmaxQ = ([v1, cp, v2]) => {
    const min = Math.min(v1, v2);
    const max = Math.max(v1, v2);
    if (cp >= v1 ? v2 >= cp : v2 <= cp) return [min, max];
    const E = (v1 * v2 - cp * cp) / (v1 - 2 * cp + v2);
    return E < min ? [E, max] : [min, E];
  };
  /**
   * Returns the most extreme points in a Cubic Bezier segment.
   * @param A an array which consist of X/Y values
   * @see https://github.com/kpym/SVGPathy/blob/acd1a50c626b36d81969f6e98e8602e128ba4302/lib/box.js#L127
   */
  const minmaxC = ([v1, cp1, cp2, v2]) => {
    const K = v1 - 3 * cp1 + 3 * cp2 - v2;
    if (Math.abs(K) < 1e-8) {
      if (v1 === v2 && v1 === cp1) return [v1, v2];
      return minmaxQ([v1, -0.5 * v1 + 1.5 * cp1, v1 - 3 * cp1 + 3 * cp2]);
    }
    const T = -v1 * cp2 + v1 * v2 - cp1 * cp2 - cp1 * v2 + cp1 * cp1 + cp2 * cp2;
    if (T <= 0) return [Math.min(v1, v2), Math.max(v1, v2)];
    const S = Math.sqrt(T);
    let min = Math.min(v1, v2);
    let max = Math.max(v1, v2);
    const L = v1 - 2 * cp1 + cp2;
    for (let R = (L + S) / K, i = 1; i <= 2; R = (L - S) / K, i++)
      if (R > 0 && R < 1) {
        const Q =
          v1 * (1 - R) * (1 - R) * (1 - R) +
          cp1 * 3 * (1 - R) * (1 - R) * R +
          cp2 * 3 * (1 - R) * R * R +
          v2 * R * R * R;
        if (Q < min) min = Q;
        if (Q > max) max = Q;
      }
    return [min, max];
  };
  /** The tools for Bezier curve computation. */
  const bezierTools = {
    bezierLength,
    bezierLengthAtT,
    calculateBezier,
    CBEZIER_MINMAX_EPSILON,
    computeBezier,
    Cvalues,
    deriveBezier,
    getBezierLength,
    getBezierLengthAtT,
    getBezierPoints,
    getTAtBezierLength,
    minmaxC,
    minmaxQ,
    Tvalues,
  };
  /**
   * Returns the signed arc length of an ellipse segment from angle `0` up to
   * the given `theta` angle, by integrating the curve speed
   * `|sqrt(rx^2 * sin^2(phi) + ry^2 * cos^2(phi))|` over the `[0, theta]`
   * interval with Gauss-Legendre quadrature.
   *
   * @param rx radius along X axis
   * @param ry radius along Y axis
   * @param theta the angle in radians
   * @returns the signed arc length
   */
  const arcLengthAtAngle = (rx, ry, theta) => {
    const sign = theta < 0 ? -1 : 1;
    const absTheta = Math.abs(theta);
    const step = Math.PI / 2;
    let total = 0;
    let remaining = absTheta;
    let offset = 0;
    while (remaining > 0) {
      const span = Math.min(step, remaining);
      const z = span / 2;
      let sum = 0;
      for (let i = 0, len = Tvalues.length; i < len; i += 1) {
        const phi = offset + z * Tvalues[i] + z;
        sum += Cvalues[i] * Math.sqrt((rx * Math.sin(phi)) ** 2 + (ry * Math.cos(phi)) ** 2);
      }
      total += z * sum;
      offset += span;
      remaining -= span;
    }
    return sign * total;
  };
  /**
   * Returns the signed arc length of an ellipse segment between two angles.
   * @param rx radius along X axis
   * @param ry radius along Y axis
   * @param from the start angle in radians
   * @param to the end angle in radians
   * @returns the signed arc length
   */
  const arcLengthBetween = (rx, ry, from, to) => {
    return arcLengthAtAngle(rx, ry, to) - arcLengthAtAngle(rx, ry, from);
  };
  /**
   * Returns the Arc segment length.
   * @param rx radius along X axis
   * @param ry radius along Y axis
   * @param theta the angle in radians
   * @returns the arc length
   */
  const arcLength = (rx, ry, theta) => {
    return Math.abs(arcLengthAtAngle(rx, ry, theta));
  };
  /**
   * Find point on ellipse at given angle around ellipse (theta);
   * @param cx the center X
   * @param cy the center Y
   * @param rx the radius X
   * @param ry the radius Y
   * @param alpha the arc rotation angle in radians
   * @param theta the arc sweep angle in radians
   * @returns a point around ellipse at given angle
   */
  const arcPoint = (cx, cy, rx, ry, alpha, theta) => {
    const { sin, cos } = Math;
    const cosA = cos(alpha);
    const sinA = sin(alpha);
    const x = rx * cos(theta);
    const y = ry * sin(theta);
    return [cx + cosA * x - sinA * y, cy + sinA * x + cosA * y];
  };
  /**
   * Returns the angle between two points.
   * @param v0 starting point
   * @param v1 ending point
   * @returns the angle in radian
   */
  const angleBetween = (v0, v1) => {
    const { x: v0x, y: v0y } = v0;
    const { x: v1x, y: v1y } = v1;
    const p = v0x * v1x + v0y * v1y;
    const n = Math.sqrt((v0x ** 2 + v0y ** 2) * (v1x ** 2 + v1y ** 2));
    return (v0x * v1y - v0y * v1x < 0 ? -1 : 1) * Math.acos(Math.min(1, Math.max(-1, p / n)));
  };
  /**
   * Returns the following properties for an Arc segment: center, start angle,
   * end angle, and radiuses on X and Y axis.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param RX the radius on X axis
   * @param RY the radius on Y axis
   * @param angle the ellipse rotation in degrees
   * @param LAF the large arc flag
   * @param SF the sweep flag
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns properties specific to Arc segments
   */
  const getArcProps = (x1, y1, RX, RY, angle, LAF, SF, x, y) => {
    const { abs, sin, cos, sqrt, PI } = Math;
    let rx = abs(RX);
    let ry = abs(RY);
    const xRotRad = (((angle % 360) + 360) % 360) * (PI / 180);
    if (x1 === x && y1 === y)
      return {
        rx,
        ry,
        startAngle: 0,
        endAngle: 0,
        center: {
          x,
          y,
        },
      };
    if (rx === 0 || ry === 0)
      return {
        rx,
        ry,
        startAngle: 0,
        endAngle: 0,
        center: {
          x: (x + x1) / 2,
          y: (y + y1) / 2,
        },
      };
    const dx = (x1 - x) / 2;
    const dy = (y1 - y) / 2;
    const transformedPoint = {
      x: cos(xRotRad) * dx + sin(xRotRad) * dy,
      y: -sin(xRotRad) * dx + cos(xRotRad) * dy,
    };
    const radiiCheck = transformedPoint.x ** 2 / rx ** 2 + transformedPoint.y ** 2 / ry ** 2;
    if (radiiCheck > 1) {
      rx *= sqrt(radiiCheck);
      ry *= sqrt(radiiCheck);
    }
    let cRadicand =
      (rx ** 2 * ry ** 2 - rx ** 2 * transformedPoint.y ** 2 - ry ** 2 * transformedPoint.x ** 2) /
      (rx ** 2 * transformedPoint.y ** 2 + ry ** 2 * transformedPoint.x ** 2);
    cRadicand = cRadicand < 0 ? 0 : cRadicand;
    const cCoef = (LAF !== SF ? 1 : -1) * sqrt(cRadicand);
    const transformedCenter = {
      x: cCoef * ((rx * transformedPoint.y) / ry),
      y: cCoef * (-(ry * transformedPoint.x) / rx),
    };
    const center = {
      x: cos(xRotRad) * transformedCenter.x - sin(xRotRad) * transformedCenter.y + (x1 + x) / 2,
      y: sin(xRotRad) * transformedCenter.x + cos(xRotRad) * transformedCenter.y + (y1 + y) / 2,
    };
    const startVector = {
      x: (transformedPoint.x - transformedCenter.x) / rx,
      y: (transformedPoint.y - transformedCenter.y) / ry,
    };
    const startAngle = angleBetween(
      {
        x: 1,
        y: 0,
      },
      startVector,
    );
    const endVector = {
      x: (-transformedPoint.x - transformedCenter.x) / rx,
      y: (-transformedPoint.y - transformedCenter.y) / ry,
    };
    let sweepAngle = angleBetween(startVector, endVector);
    if (!SF && sweepAngle > 0) sweepAngle -= 2 * PI;
    else if (SF && sweepAngle < 0) sweepAngle += 2 * PI;
    sweepAngle %= 2 * PI;
    return {
      center,
      startAngle,
      endAngle: startAngle + sweepAngle,
      rx,
      ry,
    };
  };
  /**
   * Returns the length of an Arc segment.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the length of the Arc segment
   */
  const getArcLength = (x1, y1, RX, RY, angle, LAF, SF, x, y) => {
    const { abs } = Math;
    if (RX === 0 || RY === 0) return abs(Math.sqrt((x - x1) ** 2 + (y - y1) ** 2));
    const { rx, ry, startAngle, endAngle } = getArcProps(x1, y1, RX, RY, angle, LAF, SF, x, y);
    return Math.abs(arcLengthBetween(rx, ry, startAngle, endAngle));
  };
  /**
   * Returns a point along an Arc segment at a given distance.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param RX the radius on X axis
   * @param RY the radius on Y axis
   * @param angle the ellipse rotation in degrees
   * @param LAF the large arc flag
   * @param SF the sweep flag
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param distance the distance along the arc
   * @returns a point along the Arc segment
   */
  const getPointAtArcLength = (x1, y1, RX, RY, angle, LAF, SF, x, y, distance) => {
    let point = {
      x: x1,
      y: y1,
    };
    const { center, rx, ry, startAngle, endAngle } = getArcProps(
      x1,
      y1,
      RX,
      RY,
      angle,
      LAF,
      SF,
      x,
      y,
    );
    if (typeof distance === "number") {
      const sweepAngle = endAngle - startAngle;
      const length = Math.abs(arcLengthBetween(rx, ry, startAngle, endAngle));
      if (rx === 0 || ry === 0) return getPointAtLineLength(x1, y1, x, y, distance);
      if (distance <= 0)
        point = {
          x: x1,
          y: y1,
        };
      else if (distance >= length)
        point = {
          x,
          y,
        };
      else {
        const { PI, cos, sin } = Math;
        const xRotRad = (((angle % 360) + 360) % 360) * (PI / 180);
        let lo = 0;
        let hi = 1;
        for (let i = 0; i < 25; i += 1) {
          const mid = (lo + hi) / 2;
          if (
            Math.abs(arcLengthBetween(rx, ry, startAngle, startAngle + sweepAngle * mid)) < distance
          )
            lo = mid;
          else hi = mid;
        }
        const alpha = startAngle + sweepAngle * ((lo + hi) / 2);
        const ellipseComponentX = rx * cos(alpha);
        const ellipseComponentY = ry * sin(alpha);
        point = {
          x: cos(xRotRad) * ellipseComponentX - sin(xRotRad) * ellipseComponentY + center.x,
          y: sin(xRotRad) * ellipseComponentX + cos(xRotRad) * ellipseComponentY + center.y,
        };
      }
    }
    return point;
  };
  /**
   * Returns the extrema for an Arc segment in the following format:
   * [MIN_X, MIN_Y, MAX_X, MAX_Y]
   *
   * @see https://github.com/herrstrietzel/svg-pathdata-getbbox
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param RX the radius on X axis
   * @param RY the radius on Y axis
   * @param angle the ellipse rotation in degrees
   * @param LAF the large arc flag
   * @param SF the sweep flag
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the extrema of the Arc segment
   */
  const getArcBBox = (x1, y1, RX, RY, angle, LAF, SF, x, y) => {
    const { min, max, tan, atan2, cos, PI } = Math;
    if (x1 === x && y1 === y) return [x1, y1, x, y];
    if (RX === 0 || RY === 0) return [min(x1, x), min(y1, y), max(x1, x), max(y1, y)];
    const { center, rx, ry, startAngle, endAngle } = getArcProps(
      x1,
      y1,
      RX,
      RY,
      angle,
      LAF,
      SF,
      x,
      y,
    );
    const deltaAngle = endAngle - startAngle;
    const { x: cx, y: cy } = center;
    const alpha = (angle * PI) / 180;
    const tangent = tan(alpha);
    /**
     * find min/max from zeroes of directional derivative along x and y
     * along x axis
     */
    const theta = atan2(-ry * tangent, rx);
    const angle1 = theta;
    const angle2 = theta + PI;
    const angle3 = atan2(ry, rx * tangent);
    const angle4 = angle3 + PI;
    const flipped = cos(alpha) < 0;
    const rightAngle = flipped ? angle2 : angle1;
    const leftAngle = flipped ? angle1 : angle2;
    const topAngle = flipped ? angle3 : angle4;
    const bottomAngle = flipped ? angle4 : angle3;
    const xArray = [x1, x];
    const yArray = [y1, y];
    const span = Math.abs(deltaAngle);
    const clockwise = deltaAngle >= 0;
    /**
     * tells if an extremum of the ellipse is on the arc, the offset of the
     * extremum is measured from the start of the arc, in the direction of
     * the sweep
     */
    const isOnArc = (extremum) => {
      return (
        (clockwise
          ? (((extremum - startAngle) % (2 * PI)) + 2 * PI) % (2 * PI)
          : (((startAngle - extremum) % (2 * PI)) + 2 * PI) % (2 * PI)) <=
        span + 1e-9
      );
    };
    if (isOnArc(rightAngle)) {
      const p = arcPoint(cx, cy, rx, ry, alpha, rightAngle);
      xArray.push(p[0]);
      yArray.push(p[1]);
    }
    if (isOnArc(leftAngle)) {
      const p = arcPoint(cx, cy, rx, ry, alpha, leftAngle);
      xArray.push(p[0]);
      yArray.push(p[1]);
    }
    if (isOnArc(topAngle)) {
      const p = arcPoint(cx, cy, rx, ry, alpha, topAngle);
      xArray.push(p[0]);
      yArray.push(p[1]);
    }
    if (isOnArc(bottomAngle)) {
      const p = arcPoint(cx, cy, rx, ry, alpha, bottomAngle);
      xArray.push(p[0]);
      yArray.push(p[1]);
    }
    return [min(...xArray), min(...yArray), max(...xArray), max(...yArray)];
  };
  /** The tools for elliptical arc computation. */
  const arcTools = {
    angleBetween,
    arcLength,
    arcLengthAtAngle,
    arcLengthBetween,
    arcPoint,
    getArcBBox,
    getArcLength,
    getArcProps,
    getPointAtArcLength,
  };
  /**
   * Returns a point at a given length of a CubicBezier segment.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param t a [0-1] ratio
   * @returns the point at cubic-bezier segment length
   */
  const getPointAtCubicSegmentLength = ([x1, y1, c1x, c1y, c2x, c2y, x2, y2], t) => {
    const t1 = 1 - t;
    return {
      x: t1 ** 3 * x1 + 3 * t1 ** 2 * t * c1x + 3 * t1 * t ** 2 * c2x + t ** 3 * x2,
      y: t1 ** 3 * y1 + 3 * t1 ** 2 * t * c1y + 3 * t1 * t ** 2 * c2y + t ** 3 * y2,
    };
  };
  /**
   * Returns the length of a CubicBezier segment.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the CubicBezier segment length
   */
  const getCubicLength = (x1, y1, c1x, c1y, c2x, c2y, x2, y2) => {
    return getBezierLength([x1, y1, c1x, c1y, c2x, c2y, x2, y2]);
  };
  /**
   * Returns the point along a CubicBezier segment at a given distance.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param distance the distance to look at
   * @returns the point at CubicBezier length
   */
  const getPointAtCubicLength = (x1, y1, c1x, c1y, c2x, c2y, x2, y2, distance) => {
    const distanceIsNumber = typeof distance === "number";
    let point = {
      x: x1,
      y: y1,
    };
    if (distanceIsNumber) {
      const coords = [x1, y1, c1x, c1y, c2x, c2y, x2, y2];
      const currentLength = getBezierLength(coords);
      if (distance <= 0) {
      } else if (distance >= currentLength)
        point = {
          x: x2,
          y: y2,
        };
      else {
        const t = getTAtBezierLength(coords, distance);
        point = getPointAtCubicSegmentLength(coords, t);
      }
    }
    return point;
  };
  /**
   * Returns the bounding box of a CubicBezier segment in the following format:
   * [MIN_X, MIN_Y, MAX_X, MAX_Y]
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the extrema of the CubicBezier segment
   */
  const getCubicBBox = (x1, y1, c1x, c1y, c2x, c2y, x2, y2) => {
    const cxMinMax = minmaxC([x1, c1x, c2x, x2]);
    const cyMinMax = minmaxC([y1, c1y, c2y, y2]);
    return [cxMinMax[0], cyMinMax[0], cxMinMax[1], cyMinMax[1]];
  };
  /** The tools for cubic Bezier computation. */
  const cubicTools = {
    getCubicBBox,
    getCubicLength,
    getPointAtCubicLength,
    getPointAtCubicSegmentLength,
  };
  /**
   * Returns the {x,y} coordinates of a point at a
   * given length of a quadratic-bezier segment.
   *
   * @see https://github.com/substack/point-at-length
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param cx the control point X
   * @param cy the control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param t a [0-1] ratio
   * @returns the requested {x,y} coordinates
   */
  const getPointAtQuadSegmentLength = ([x1, y1, cx, cy, x2, y2], t) => {
    const t1 = 1 - t;
    return {
      x: t1 ** 2 * x1 + 2 * t1 * t * cx + t ** 2 * x2,
      y: t1 ** 2 * y1 + 2 * t1 * t * cy + t ** 2 * y2,
    };
  };
  /**
   * Returns the length of a QuadraticBezier segment.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param cx the control point X
   * @param cy the control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the QuadraticBezier segment length
   */
  const getQuadLength = (x1, y1, cx, cy, x2, y2) => {
    return getBezierLength([x1, y1, cx, cy, x2, y2]);
  };
  /**
   * Returns the point along a QuadraticBezier segment at a given distance.
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param cx the control point X
   * @param cy the control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @param distance the distance to look at
   * @returns the point at QuadraticBezier length
   */
  const getPointAtQuadLength = (x1, y1, cx, cy, x2, y2, distance) => {
    const distanceIsNumber = typeof distance === "number";
    let point = {
      x: x1,
      y: y1,
    };
    if (distanceIsNumber) {
      const coords = [x1, y1, cx, cy, x2, y2];
      const currentLength = getBezierLength(coords);
      if (distance <= 0) {
      } else if (distance >= currentLength)
        point = {
          x: x2,
          y: y2,
        };
      else {
        const t = getTAtBezierLength(coords, distance);
        point = getPointAtQuadSegmentLength(coords, t);
      }
    }
    return point;
  };
  /**
   * Returns the bounding box of a QuadraticBezier segment in the following format:
   * [MIN_X, MIN_Y, MAX_X, MAX_Y]
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param cx the control point X
   * @param cy the control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the extrema of the QuadraticBezier segment
   */
  const getQuadBBox = (x1, y1, cx, cy, x2, y2) => {
    const cxMinMax = minmaxQ([x1, cx, x2]);
    const cyMinMax = minmaxQ([y1, cy, y2]);
    return [cxMinMax[0], cyMinMax[0], cxMinMax[1], cyMinMax[1]];
  };
  /** The tools for quadratic Bezier computation. */
  const quadTools = {
    getPointAtQuadLength,
    getPointAtQuadSegmentLength,
    getQuadBBox,
    getQuadLength,
  };
  /**
   * Returns the square root of the distance
   * between two given points.
   *
   * @param a the first point coordinates
   * @param b the second point coordinates
   * @returns the distance value
   */
  const distanceSquareRoot$1 = (a, b) => {
    return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]));
  };
  /**
   * d3-polygon-area
   * @see https://github.com/d3/d3-polygon
   *
   * Returns the area of a polygon.
   *
   * @param polygon Array of [x, y]
   * @returns Signed area
   */
  const polygonArea = (polygon) => {
    const n = polygon.length;
    let i = -1;
    let a;
    let b = polygon[n - 1];
    let area = 0;
    while (++i < n) {
      a = b;
      b = polygon[i];
      area += a[1] * b[0] - a[0] * b[1];
    }
    return area / 2;
  };
  /**
   * d3-polygon-length
   * https://github.com/d3/d3-polygon
   *
   * Returns the perimeter of a polygon.
   *
   * @param polygon an array of coordinates
   * @returns the polygon length
   */
  const polygonLength = (polygon) => {
    return polygon.reduce((length, point, i) => {
      if (i) return length + distanceSquareRoot$1(polygon[i - 1], point);
      return 0;
    }, 0);
  };
  /**
   * Computes the centroid (geometric center) of a polygon.
   * Uses average of all endpoint coordinates (robust for polygons and curves).
   *
   * @param polygon A polygon with consists of [x, y] tuples
   * @returns [x, y] centroid
   */
  const polygonCentroid = (polygon) => {
    if (polygon.length === 0) return [0, 0];
    let sumX = 0;
    let sumY = 0;
    for (const [x, y] of polygon) {
      sumX += x;
      sumY += y;
    }
    const count = polygon.length;
    return [sumX / count, sumY / count];
  };
  /** The tools for polygon computation. */
  const polygonTools$1 = {
    polygonArea,
    polygonLength,
    polygonCentroid,
  };
  /**
   * Returns the coordinates of a specified distance
   * ratio between two points.
   *
   * @param a the first point coordinates
   * @param b the second point coordinates
   * @param t the ratio
   * @returns the midpoint coordinates
   */
  const midPoint$1 = ([ax, ay], [bx, by], t) => {
    return [ax + (bx - ax) * t, ay + (by - ay) * t];
  };
  /**
   * Returns an {x,y} vector rotated by a given
   * angle in radian.
   *
   * @param x the initial vector x
   * @param y the initial vector y
   * @param rad the radian vector angle
   * @returns the rotated vector
   */
  const rotateVector = (x, y, rad) => {
    const { sin, cos } = Math;
    return {
      x: x * cos(rad) - y * sin(rad),
      y: x * sin(rad) + y * cos(rad),
    };
  };
  /**
   * Rounds a number to the specified number of decimal places.
   *
   * @param n - The number to round
   * @param round - Number of decimal places
   * @returns The rounded number
   */
  const roundTo = (n, round) => {
    const pow = round >= 1 ? 10 ** round : 1;
    return round > 0 ? Math.round(n * pow) / pow : Math.round(n);
  };
  /** SVGPathCommander default options */
  const defaultOptions = {
    origin: [0, 0, 0],
    round: 4,
  };
  /** Segment params length */
  const paramsCounts = {
    a: 7,
    c: 6,
    h: 1,
    l: 2,
    m: 2,
    r: 4,
    q: 4,
    s: 4,
    t: 2,
    v: 1,
    z: 0,
  };
  /**
   * The number of parameters of every command, by character code.
   *
   * The parser looks the number of the parameters of a command up for every
   * segment it scans, and the lookup by character code spares it the
   * lowercasing of the command and the lookup of the string.
   *
   * @internal
   */
  const paramsCountsByCode = /* @__PURE__ */ new Uint8Array(128);
  for (const [command, count] of Object.entries(paramsCounts)) {
    const code = command.charCodeAt(0);
    paramsCountsByCode[code] = count;
    paramsCountsByCode[code - 32] = count;
  }
  /**
   * Breaks the parsing of a pathString once a segment is finalized.
   *
   * @param path - The PathParser instance
   */
  const finalizeSegment = (path) => {
    let pathCommand = path.pathValue[path.segmentStart];
    const { data } = path;
    let index = 0;
    let paramCount = paramsCountsByCode[pathCommand.charCodeAt(0) | 32];
    let isMove = pathCommand === "m" || pathCommand === "M";
    while (data.length - index >= paramCount) {
      if (isMove && data.length - index > 2) {
        const segment = new Array(3);
        segment[0] = pathCommand;
        segment[1] = data[index];
        segment[2] = data[index + 1];
        path.segments.push(segment);
        index += 2;
        isMove = false;
        pathCommand = pathCommand === "m" ? "l" : "L";
        paramCount = 2;
      } else {
        const segment = new Array(paramCount + 1);
        segment[0] = pathCommand;
        for (let i = 0; i < paramCount; i += 1) segment[i + 1] = data[index + i];
        path.segments.push(segment);
        index += paramCount;
      }
      if (!paramCount) break;
    }
  };
  /** Error prefix used in all SVGPathCommander TypeError messages. */
  const error = "SVGPathCommanderError";
  /**
   * Validates an A (arc-to) specific path command value.
   * Usually a `large-arc-flag` or `sweep-flag`.
   *
   * @param path - The PathParser instance
   */
  const scanFlag = (path) => {
    const { index, pathValue } = path;
    const code = pathValue.charCodeAt(index);
    if (code === 48) {
      path.param = 0;
      path.index += 1;
      return;
    }
    if (code === 49) {
      path.param = 1;
      path.index += 1;
      return;
    }
    path.err = `${error}: invalid Arc flag "${pathValue[index]}", expecting 0 or 1 at index ${index}`;
  };
  /**
   * Checks if a character is a digit.
   *
   * @param code the character to check
   * @returns check result
   */
  const isDigit = (code) => {
    return code >= 48 && code <= 57;
  };
  /** Error message prefix used when a path string cannot be parsed. */
  const invalidPathValue$1 = "Invalid path value";
  /**
   * Validates every character of the path string,
   * every path command, negative numbers or floating point numbers.
   *
   * @param path - The PathParser instance
   */
  const scanParam = (path) => {
    const { max, pathValue, index: start } = path;
    let index = start;
    let hasCeiling = false;
    let hasDecimal = false;
    let hasDot = false;
    let ch;
    if (index >= max) {
      path.err = `${error}: ${invalidPathValue$1} at index ${index}, "pathValue" is missing param`;
      return;
    }
    ch = pathValue.charCodeAt(index);
    if (ch === 43 || ch === 45) {
      index += 1;
      ch = pathValue.charCodeAt(index);
    }
    if (!isDigit(ch) && ch !== 46) {
      path.err = `${error}: ${invalidPathValue$1} at index ${index}, "${pathValue[index]}" is not a number`;
      return;
    }
    if (ch !== 46) {
      index += 1;
      ch = pathValue.charCodeAt(index);
      while (index < max && isDigit(pathValue.charCodeAt(index))) {
        index += 1;
        hasCeiling = true;
      }
      ch = pathValue.charCodeAt(index);
    }
    if (ch === 46) {
      hasDot = true;
      index += 1;
      while (isDigit(pathValue.charCodeAt(index))) {
        index += 1;
        hasDecimal = true;
      }
      ch = pathValue.charCodeAt(index);
    }
    if (ch === 101 || ch === 69) {
      if (hasDot && !hasCeiling && !hasDecimal) {
        path.err = `${error}: ${invalidPathValue$1} at index ${index}, "${pathValue[index]}" invalid float exponent`;
        return;
      }
      index += 1;
      ch = pathValue.charCodeAt(index);
      if (ch === 43 || ch === 45) index += 1;
      if (index < max && isDigit(pathValue.charCodeAt(index)))
        while (index < max && isDigit(pathValue.charCodeAt(index))) index += 1;
      else {
        path.err = `${error}: ${invalidPathValue$1} at index ${index}, "${pathValue[index]}" invalid integer exponent`;
        return;
      }
    }
    path.index = index;
    path.param = scanNumber(pathValue, start, index);
    if (!Number.isFinite(path.param))
      path.err = `${error}: ${invalidPathValue$1} at index ${start}, "${pathValue.slice(start, index)}" is not a finite number`;
  };
  /**
   * Converts a validated number substring to a Number without
   * allocating a new string, matching `+str.slice(start, end)`.
   *
   * Falls back to the native conversion when the value cannot be
   * represented exactly with plain double arithmetic (more than 15
   * significant digits or an exponent beyond +-22).
   *
   * @param str - the path string
   * @param start - the index of the first char of the number
   * @param end - the index after the last char of the number
   * @returns the parsed number
   */
  const scanNumber = (str, start, end) => {
    let i = start;
    let sign = 1;
    let param = 0;
    let decimals = 0;
    let sigDigits = 0;
    let inFraction = false;
    let expSign = 1;
    let exp = 0;
    const ch = str.charCodeAt(i);
    if (ch === 43) i += 1;
    else if (ch === 45) {
      sign = -1;
      i += 1;
    }
    for (; i < end; i += 1) {
      const code = str.charCodeAt(i);
      if (code === 46) inFraction = true;
      else if (code === 101 || code === 69) {
        i += 1;
        const expCode = str.charCodeAt(i);
        if (expCode === 43) i += 1;
        else if (expCode === 45) {
          expSign = -1;
          i += 1;
        }
        for (; i < end; i += 1) exp = exp * 10 + (str.charCodeAt(i) - 48);
      } else {
        const digit = code - 48;
        if (digit !== 0 || param !== 0) sigDigits += 1;
        param = param * 10 + digit;
        if (inFraction) decimals += 1;
      }
    }
    if (sigDigits > 15 || sigDigits === 0) return +str.slice(start, end);
    const scale = expSign * exp - decimals;
    if (scale > 22 || scale < -22) return +str.slice(start, end);
    if (scale >= 0) return sign * param * 10 ** scale;
    return (sign * param) / 10 ** -scale;
  };
  /**
   * The characters the SVG path grammar accepts as white space.
   *
   * The set is built once, at module level: the parser calls `isSpace` for
   * every single character of a path, and building the list on every call
   * made the tokenizer allocate its way through a path.
   */
  const spaces = /* @__PURE__ */ new Set([
    5760, 6158, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8239, 8287, 12288,
    65279, 10, 13, 8232, 8233, 32, 9, 11, 12, 160,
  ]);
  /**
   * Checks if the character is a space.
   *
   * @param ch the character to check
   * @returns check result
   */
  const isSpace = (ch) => {
    return spaces.has(ch);
  };
  /**
   * Points the parser to the next character in the
   * path string every time it encounters any kind of
   * space character.
   *
   * @param path - The PathParser instance
   */
  const skipSpaces = (path) => {
    const { pathValue, max } = path;
    while (path.index < max && isSpace(pathValue.charCodeAt(path.index))) path.index += 1;
  };
  /**
   * Checks if the character is a path command.
   *
   * @param code the character to check
   * @returns check result
   */
  const isPathCommand = (code) => {
    switch (code | 32) {
      case 109:
      case 122:
      case 108:
      case 104:
      case 118:
      case 99:
      case 115:
      case 113:
      case 116:
      case 97:
        return true;
      default:
        return false;
    }
  };
  /**
   * Checks if the character is or belongs to a number.
   * [0-9]|+|-|.
   *
   * @param code the character to check
   * @returns check result
   */
  const isDigitStart = (code) => {
    return isDigit(code) || code === 43 || code === 45 || code === 46;
  };
  /**
   * Checks if the character is an A (arc-to) path command.
   *
   * @param code the character to check
   * @returns check result
   */
  const isArcCommand = (code) => {
    return (code | 32) === 97;
  };
  /**
   * Checks if the character is a MoveTo command.
   *
   * @param code the character to check
   * @returns check result
   */
  const isMoveCommand = (code) => {
    switch (code | 32) {
      case 109:
      case 77:
        return true;
      default:
        return false;
    }
  };
  /**
   * Scans every character in the path string to determine
   * where a segment starts and where it ends.
   *
   * @param path - The PathParser instance
   */
  const scanSegment = (path) => {
    var _lastSegment$;
    const { max, pathValue, index, segments } = path;
    const cmdCode = pathValue.charCodeAt(index);
    const reqParams = paramsCountsByCode[cmdCode];
    path.segmentStart = index;
    if (!isPathCommand(cmdCode)) {
      path.err = `${error}: ${invalidPathValue$1} "${pathValue[index]}" is not a path command at index ${index}`;
      return;
    }
    const lastSegment = segments[segments.length - 1];
    if (
      !isMoveCommand(cmdCode) &&
      (lastSegment === null ||
      lastSegment === void 0 ||
      (_lastSegment$ = lastSegment[0]) === null ||
      _lastSegment$ === void 0
        ? void 0
        : _lastSegment$.toLocaleLowerCase()) === "z"
    ) {
      path.err = `${error}: ${invalidPathValue$1} "${pathValue[index]}" is not a MoveTo path command at index ${index}`;
      return;
    }
    path.index += 1;
    skipSpaces(path);
    path.data = [];
    if (!reqParams) {
      finalizeSegment(path);
      return;
    }
    for (;;) {
      for (let i = reqParams; i > 0; i -= 1) {
        if (isArcCommand(cmdCode) && (i === 3 || i === 4)) scanFlag(path);
        else scanParam(path);
        if (path.err.length) return;
        path.data.push(path.param);
        skipSpaces(path);
        if (path.index < max && pathValue.charCodeAt(path.index) === 44) {
          path.index += 1;
          skipSpaces(path);
        }
      }
      if (path.index >= path.max) break;
      if (!isDigitStart(pathValue.charCodeAt(path.index))) break;
    }
    finalizeSegment(path);
  };
  /**
   * The `PathParser` is used by the `parsePathString` static method
   * to generate a `pathArray`.
   *
   * @param pathString - The SVG path string to parse
   */
  var PathParser = class {
    constructor(pathString) {
      this.segments = [];
      this.pathValue = pathString;
      this.max = pathString.length;
      this.index = 0;
      this.param = 0;
      this.segmentStart = 0;
      this.data = [];
      this.err = "";
    }
  };
  /**
   * Parses a path string value and returns an array
   * of segments we like to call `PathArray`.
   *
   * If parameter value is already a `PathArray`,
   * return a clone of it.
   *
   * A path must begin with a moveto command, so a path that starts with another
   * command is in error. A leading relative moveto is a pair of absolute
   * coordinates, so it is rewritten as an absolute one.
   *
   * @example
   * parsePathString("M 0 0L50 50")
   * // => [["M",0,0],["L",50,50]]
   *
   * @param pathInput the string to be parsed
   * @returns the resulted `pathArray` or error string
   */
  const parsePathString = (pathInput) => {
    let path;
    if (typeof pathInput !== "string") path = pathInput.slice(0);
    else {
      const parser = new PathParser(pathInput);
      skipSpaces(parser);
      while (parser.index < parser.max && !parser.err.length) scanSegment(parser);
      if (parser.err.length) throw TypeError(parser.err);
      path = parser.segments;
    }
    const first = path[0];
    if (!first) return path;
    if (typeof first[0] !== "string")
      throw new TypeError(`${error}: invalid path segment at index 0`);
    if (first[0] === "m")
      /**
       * force absolute first M
       * getPathBBox calculation requires first segment to be absolute
       * @see https://github.com/thednp/svg-path-commander/pull/49
       */
      path[0] = ["M", first[1], first[2]];
    else if (first[0] !== "M")
      throw new TypeError(`${error}: path data must begin with a moveto command`);
    return path;
  };
  /**
   * Returns an absolute segment of a `PathArray` object.
   *
   * The current point of a path starts at the origin, so the first segment
   * of a path is absolutized against `[0, 0]`: a relative moveto at the
   * start of a path is an absolute one, as the SVG spec requires.
   *
   * @param segment the segment object
   * @param _index the segment index
   * @param lastX the last known X value
   * @param lastY the last known Y value
   * @returns the absolute segment
   */
  const absolutizeSegment = (segment, _index, lastX, lastY) => {
    const [pathCommand] = segment;
    const absCommand = pathCommand.toUpperCase();
    if (absCommand === pathCommand) return segment;
    if (absCommand === "A")
      return [
        absCommand,
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        segment[5],
        segment[6] + lastX,
        segment[7] + lastY,
      ];
    else if (absCommand === "V") return [absCommand, segment[1] + lastY];
    else if (absCommand === "H") return [absCommand, segment[1] + lastX];
    else if (absCommand === "L") return [absCommand, segment[1] + lastX, segment[2] + lastY];
    else if (absCommand === "C")
      return [
        absCommand,
        segment[1] + lastX,
        segment[2] + lastY,
        segment[3] + lastX,
        segment[4] + lastY,
        segment[5] + lastX,
        segment[6] + lastY,
      ];
    else {
      const absValues = [];
      const seglen = segment.length;
      for (let j = 1; j < seglen; j += 1) absValues.push(segment[j] + (j % 2 ? lastX : lastY));
      return [absCommand].concat(absValues);
    }
  };
  /**
   * Iterates over a `PathArray`, executing a callback for each segment.
   * The callback can:
   * - Read current position (`x`, `y`)
   * - Modify the segment (return new segment)
   * - Stop early (return `false`)
   *
   * The iterator maintains accurate current point (`x`, `y`) and subpath start (`mx`, `my`)
   * while correctly handling relative/absolute commands, including H/V and Z.
   *
   * **Important**: If the callback returns a new segment with more coordinates (e.g., Q → C),
   * the path length may increase, and iteration will continue over new segments.
   *
   * @template T - Specific PathArray type (e.g., CurveArray, PolylineArray)
   * @param path - The source `PathArray` to iterate over
   * @param iterator - Callback function for each segment
   * @param iterator.segment - Current path segment
   * @param iterator.index - Index of current segment
   * @param iterator.x - Current X position (after applying relative offset)
   * @param iterator.y - Current Y position (after applying relative offset)
   * @returns The modified `path` (or original if no changes)
   *
   * @example
   * iterate(path, (seg, i, x, y) => {
   *   if (seg[0] === 'L') return ['C', x, y, seg[1], seg[2], seg[1], seg[2]];
   * });
   */
  const iterate = (path, iterator) => {
    let x = 0;
    let y = 0;
    let mx = 0;
    let my = 0;
    let i = 0;
    while (i < path.length) {
      const segment = path[i];
      const pathCommand = segment[0];
      if (typeof pathCommand !== "string")
        throw new TypeError(`${error}: invalid path segment at index ${i}`);
      const commandCode = pathCommand.charCodeAt(0);
      const isRelative = commandCode >= 97;
      const absCommand = isRelative ? String.fromCharCode(commandCode - 32) : pathCommand;
      const iteratorResult = iterator(segment, i, x, y);
      if (iteratorResult === false) break;
      if (absCommand === "Z") {
        x = mx;
        y = my;
      } else if (absCommand === "H") x = segment[1] + (isRelative ? x : 0);
      else if (absCommand === "V") y = segment[1] + (isRelative ? y : 0);
      else {
        const segLen = segment.length;
        x = segment[segLen - 2] + (isRelative ? x : 0);
        y = segment[segLen - 1] + (isRelative ? y : 0);
        if (absCommand === "M") {
          mx = x;
          my = y;
        }
      }
      if (iteratorResult) path[i] = iteratorResult;
      i += 1;
    }
    return path;
  };
  /**
   * Parses a path string value or object and returns an array
   * of segments, all converted to absolute values.
   *
   * @param pathInput - The path string or PathArray
   * @returns The resulted PathArray with absolute values
   *
   * @example
   * ```ts
   * pathToAbsolute('M10 10l80 80')
   * // => [['M', 10, 10], ['L', 90, 90]]
   * ```
   */
  const pathToAbsolute = (pathInput) => {
    const path = parsePathString(pathInput);
    return iterate(path, absolutizeSegment);
  };
  /**
   * Returns a relative segment of a `PathArray` object.
   *
   * @param segment the segment object
   * @param index the segment index
   * @param lastX the last known X value
   * @param lastY the last known Y value
   * @returns the relative segment
   */
  const relativizeSegment = (segment, index, lastX, lastY) => {
    const [pathCommand] = segment;
    const relCommand = pathCommand.toLowerCase();
    if (index === 0 || pathCommand === relCommand) return segment;
    if (relCommand === "a")
      return [
        relCommand,
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        segment[5],
        segment[6] - lastX,
        segment[7] - lastY,
      ];
    else if (relCommand === "v") return [relCommand, segment[1] - lastY];
    else if (relCommand === "h") return [relCommand, segment[1] - lastX];
    else if (relCommand === "l") return [relCommand, segment[1] - lastX, segment[2] - lastY];
    else {
      const relValues = [];
      const seglen = segment.length;
      for (let j = 1; j < seglen; j += 1) relValues.push(segment[j] - (j % 2 ? lastX : lastY));
      return [relCommand].concat(relValues);
    }
  };
  /**
   * Parses a path string value or object and returns an array
   * of segments, all converted to relative values.
   *
   * @param pathInput - The path string or PathArray
   * @returns The resulted PathArray with relative values
   *
   * @example
   * ```ts
   * pathToRelative('M10 10L90 90')
   * // => [['M', 10, 10], ['l', 80, 80]]
   * ```
   */
  const pathToRelative = (pathInput) => {
    const path = parsePathString(pathInput);
    return iterate(path, relativizeSegment);
  };
  /**
   * Converts an L (line-to) segment to C (cubic-bezier).
   *
   * @param x1 line start x
   * @param y1 line start y
   * @param x2 line end x
   * @param y2 line end y
   * @returns the cubic-bezier segment
   */
  const lineToCubic = (x1, y1, x2, y2) => {
    const c1 = midPoint$1([x1, y1], [x2, y2], 1 / 3);
    const c2 = midPoint$1([x1, y1], [x2, y2], 2 / 3);
    return [c1[0], c1[1], c2[0], c2[1], x2, y2];
  };
  /**
   * Converts A (arc-to) segments to C (cubic-bezier-to).
   *
   * For more information of where this math came from visit:
   * http://www.w3.org/TR/SVG11/implnote.html#ArcImplementationNotes
   *
   * @param X1 the starting x position
   * @param Y1 the starting y position
   * @param RX x-radius of the arc
   * @param RY y-radius of the arc
   * @param angle x-axis-rotation of the arc
   * @param LAF large-arc-flag of the arc
   * @param SF sweep-flag of the arc
   * @param X2 the ending x position
   * @param Y2 the ending y position
   * @param recursive the parameters needed to split arc into 2 segments
   * @returns the resulting cubic-bezier segment(s)
   */
  const arcToCubic = (X1, Y1, RX, RY, angle, LAF, SF, X2, Y2, recursive) => {
    let x1 = X1;
    let y1 = Y1;
    let rx = Math.abs(RX);
    let ry = Math.abs(RY);
    let x2 = X2;
    let y2 = Y2;
    const d120 = (Math.PI * 120) / 180;
    if (!recursive && (rx === 0 || ry === 0)) return lineToCubic(X1, Y1, X2, Y2);
    const rad = (Math.PI / 180) * (+angle || 0);
    let res = [];
    let xy;
    let f1;
    let f2;
    let cx;
    let cy;
    if (!recursive) {
      xy = rotateVector(x1, y1, -rad);
      x1 = xy.x;
      y1 = xy.y;
      xy = rotateVector(x2, y2, -rad);
      x2 = xy.x;
      y2 = xy.y;
      const x = (x1 - x2) / 2;
      const y = (y1 - y2) / 2;
      let h = (x * x) / (rx * rx) + (y * y) / (ry * ry);
      if (h > 1) {
        h = Math.sqrt(h);
        rx *= h;
        ry *= h;
      }
      const rx2 = rx * rx;
      const ry2 = ry * ry;
      const k =
        (LAF === SF ? -1 : 1) *
        Math.sqrt(Math.abs((rx2 * ry2 - rx2 * y * y - ry2 * x * x) / (rx2 * y * y + ry2 * x * x)));
      cx = (k * rx * y) / ry + (x1 + x2) / 2;
      cy = (k * -ry * x) / rx + (y1 + y2) / 2;
      f1 = Math.asin(((((y1 - cy) / ry) * 10 ** 9) >> 0) / 10 ** 9);
      f2 = Math.asin(((((y2 - cy) / ry) * 10 ** 9) >> 0) / 10 ** 9);
      f1 = x1 < cx ? Math.PI - f1 : f1;
      f2 = x2 < cx ? Math.PI - f2 : f2;
      if (f1 < 0) f1 = Math.PI * 2 + f1;
      if (f2 < 0) f2 = Math.PI * 2 + f2;
      if (SF && f1 > f2) f1 -= Math.PI * 2;
      if (!SF && f2 > f1) f2 -= Math.PI * 2;
    } else [f1, f2, cx, cy] = recursive;
    let df = f2 - f1;
    if (Math.abs(df) > d120) {
      const f2old = f2;
      const x2old = x2;
      const y2old = y2;
      f2 = f1 + d120 * (SF && f2 > f1 ? 1 : -1);
      x2 = cx + rx * Math.cos(f2);
      y2 = cy + ry * Math.sin(f2);
      res = arcToCubic(x2, y2, rx, ry, angle, 0, SF, x2old, y2old, [f2, f2old, cx, cy]);
    }
    df = f2 - f1;
    const c1 = Math.cos(f1);
    const s1 = Math.sin(f1);
    const c2 = Math.cos(f2);
    const s2 = Math.sin(f2);
    const t = Math.tan(df / 4);
    const hx = (4 / 3) * rx * t;
    const hy = (4 / 3) * ry * t;
    const m1 = [x1, y1];
    const m2 = [x1 + hx * s1, y1 - hy * c1];
    const m3 = [x2 + hx * s2, y2 - hy * c2];
    const m4 = [x2, y2];
    m2[0] = 2 * m1[0] - m2[0];
    m2[1] = 2 * m1[1] - m2[1];
    if (recursive) return [m2[0], m2[1], m3[0], m3[1], m4[0], m4[1]].concat(res);
    res = [m2[0], m2[1], m3[0], m3[1], m4[0], m4[1]].concat(res);
    const newres = [];
    for (let i = 0, ii = res.length; i < ii; i += 1)
      newres[i] =
        i % 2 ? rotateVector(res[i - 1], res[i], rad).y : rotateVector(res[i], res[i + 1], rad).x;
    return newres;
  };
  /**
   * Converts a Q (quadratic-bezier) segment to C (cubic-bezier).
   *
   * @param x1 curve start x
   * @param y1 curve start y
   * @param qx control point x
   * @param qy control point y
   * @param x2 curve end x
   * @param y2 curve end y
   * @returns the cubic-bezier segment
   */
  const quadToCubic = (x1, y1, qx, qy, x2, y2) => {
    const r13 = 1 / 3;
    const r23 = 2 / 3;
    return [
      r13 * x1 + r23 * qx,
      r13 * y1 + r23 * qy,
      r13 * x2 + r23 * qx,
      r13 * y2 + r23 * qy,
      x2,
      y2,
    ];
  };
  /**
   * Converts any segment to C (cubic-bezier).
   *
   * A segment that is already a cubic, or a command the converter does not
   * handle, is returned unchanged.
   *
   * @param segment the source segment
   * @param params the source segment parameters
   * @returns the cubic-bezier segment
   */
  const segmentToCubic = (segment, params) => {
    const pathCommand = segment[0];
    const values = segment.slice(1).map(Number);
    const [x, y] = values;
    const { x1: px1, y1: py1 } = params;
    if (!"TQ".includes(pathCommand)) {
      params.qx = null;
      params.qy = null;
    }
    if (pathCommand === "M") {
      params.mx = x;
      params.my = y;
      params.x = x;
      params.y = y;
      return segment;
    } else if (pathCommand === "A")
      return ["C"].concat(
        arcToCubic(
          px1,
          py1,
          values[0],
          values[1],
          values[2],
          values[3],
          values[4],
          values[5],
          values[6],
        ),
      );
    else if (pathCommand === "Q") {
      params.qx = x;
      params.qy = y;
      return ["C"].concat(quadToCubic(px1, py1, values[0], values[1], values[2], values[3]));
    } else if (pathCommand === "L") return ["C"].concat(lineToCubic(px1, py1, x, y));
    else if (pathCommand === "Z") return ["C"].concat(lineToCubic(px1, py1, params.mx, params.my));
    return segment;
  };
  /**
   * Normalizes a single segment of a `pathArray` object.
   *
   * @param segment the segment object
   * @param params the normalization parameters
   * @param prevCommand the command of the previous segment
   * @returns the normalized segment
   */
  const normalizeSegment = (segment, params, prevCommand) => {
    const [pathCommand] = segment;
    const absCommand = pathCommand.toUpperCase();
    const isRelative = pathCommand !== absCommand;
    const { x, y } = params;
    if (!"TQ".includes(absCommand)) {
      params.qx = null;
      params.qy = null;
    }
    const absolute = (index) => {
      const value = segment[index];
      if (!isRelative) return value;
      return index % 2 === 1 ? value + x : value + y;
    };
    if (absCommand === "A")
      return [
        "A",
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        segment[5],
        segment[6] + (isRelative ? x : 0),
        segment[7] + (isRelative ? y : 0),
      ];
    else if (absCommand === "H") return ["L", absolute(1), y];
    else if (absCommand === "V") return ["L", x, segment[1] + (isRelative ? y : 0)];
    else if (absCommand === "L") return ["L", absolute(1), absolute(2)];
    else if (absCommand === "M") return ["M", absolute(1), absolute(2)];
    else if (absCommand === "C")
      return ["C", absolute(1), absolute(2), absolute(3), absolute(4), absolute(5), absolute(6)];
    else if (absCommand === "S") {
      const canReflect = prevCommand != null && "CS".includes(prevCommand);
      return [
        "C",
        canReflect && params.x2 != null ? x * 2 - params.x2 : x,
        canReflect && params.y2 != null ? y * 2 - params.y2 : y,
        absolute(1),
        absolute(2),
        absolute(3),
        absolute(4),
      ];
    } else if (absCommand === "T") {
      const qx = params.qx != null ? x * 2 - params.qx : x;
      const qy = params.qy != null ? y * 2 - params.qy : y;
      params.qx = qx;
      params.qy = qy;
      return ["Q", qx, qy, absolute(1), absolute(2)];
    } else if (absCommand === "Q") {
      const nqx = absolute(1);
      const nqy = absolute(2);
      params.qx = nqx;
      params.qy = nqy;
      return ["Q", nqx, nqy, absolute(3), absolute(4)];
    } else if (absCommand === "Z") return ["Z"];
    return segment;
  };
  /**
   * Default parser parameters object used to track position state
   * while iterating through path segments.
   */
  const paramsParser = {
    mx: 0,
    my: 0,
    x1: 0,
    y1: 0,
    x2: null,
    y2: null,
    x: 0,
    y: 0,
    qx: null,
    qy: null,
  };
  /**
   * Parses a path string or PathArray and returns a new one
   * in which all segments are converted to cubic-bezier.
   *
   * @param pathInput - The path string or PathArray
   * @returns The resulted CurveArray with all segments as cubic beziers
   *
   * @example
   * ```ts
   * pathToCurve('M10 50q15 -25 30 0')
   * // => [['M', 10, 50], ['C', 20, 33.3333, 30, 33.3333, 40, 50]]
   * ```
   */
  const pathToCurve$1 = (pathInput) => {
    const params = { ...paramsParser };
    const path = parsePathString(pathInput);
    let prevCommand = null;
    return iterate(path, (seg, index, lastX, lastY) => {
      params.x = lastX;
      params.y = lastY;
      const normalSegment = normalizeSegment(seg, params, prevCommand);
      if (normalSegment[0] === "M") {
        params.mx = normalSegment[1];
        params.my = normalSegment[2];
      }
      let result = segmentToCubic(normalSegment, params);
      if (result[0] === "C" && result.length > 7) {
        const values = result;
        const segments = [];
        for (let i = 7; i < values.length; i += 6)
          segments.push(["C"].concat(values.slice(i, i + 6)));
        path.splice(index + 1, 0, ...segments);
        result = values.slice(0, 7);
      }
      const seglen = result.length;
      params.x1 = +result[seglen - 2];
      params.y1 = +result[seglen - 1];
      if (normalSegment[0] === "C") {
        params.x2 = +result[seglen - 4];
        params.y2 = +result[seglen - 3];
      } else {
        params.x2 = null;
        params.y2 = null;
      }
      prevCommand = normalSegment[0];
      return result;
    });
  };
  /**
   * Returns a valid `d` attribute string value created
   * by rounding values and concatenating the PathArray segments.
   *
   * @param path - The PathArray object
   * @param roundOption - Amount of decimals to round values to, or "off"
   * @returns The concatenated path string
   *
   * @example
   * ```ts
   * pathToString([['M', 10, 10], ['L', 90, 90]], 2)
   * // => 'M10 10L90 90'
   * ```
   */
  const pathToString$1 = (path, roundOption) => {
    const pathLen = path.length;
    let { round } = defaultOptions;
    let segment = path[0];
    let result = "";
    round =
      roundOption === "off"
        ? roundOption
        : typeof roundOption === "number" && roundOption >= 0
          ? roundOption
          : typeof round === "number" && round >= 0
            ? round
            : "off";
    const pow = round === "off" ? 0 : 10 ** round;
    for (let i = 0; i < pathLen; i += 1) {
      segment = path[i];
      const pathCommand = segment[0];
      const segLen = segment.length;
      result += pathCommand;
      if (round === "off")
        for (let j = 1; j < segLen; j += 1) {
          result += segment[j];
          if (j !== segLen - 1) result += " ";
        }
      else
        for (let j = 1; j < segLen; j += 1) {
          result += Math.round(segment[j] * pow) / pow;
          if (j !== segLen - 1) result += " ";
        }
    }
    return result;
  };
  /**
   * The bounding box of an empty path.
   */
  const emptyBBox = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    x2: 0,
    y2: 0,
    cx: 0,
    cy: 0,
    cz: 0,
  };
  /**
   * Calculates the bounding box of a path.
   *
   * @param pathInput - The path string or PathArray
   * @returns An object with width, height, x, y, x2, y2, cx, cy, cz properties
   *
   * @example
   * ```ts
   * getPathBBox('M0 0L100 0L100 100L0 100Z')
   * // => { x: 0, y: 0, width: 100, height: 100, x2: 100, y2: 100, cx: 50, cy: 50, cz: 150 }
   * ```
   */
  const getPathBBox = (pathInput) => {
    if (!pathInput) return { ...emptyBBox };
    const path = parsePathString(pathInput);
    if (!path.length) return { ...emptyBBox };
    let pathCommand = "M";
    let mx = 0;
    let my = 0;
    const { max, min } = Math;
    let xMin = 1e400;
    let yMin = 1e400;
    let xMax = -1e400;
    let yMax = -1e400;
    let minX = 0;
    let minY = 0;
    let maxX = 0;
    let maxY = 0;
    let paramX1 = 0;
    let paramY1 = 0;
    let paramX2 = 0;
    let paramY2 = 0;
    let paramQX = null;
    let paramQY = null;
    iterate(path, (seg, index, lastX, lastY) => {
      [pathCommand] = seg;
      const commandCode = pathCommand.charCodeAt(0);
      const isRelative = commandCode >= 97;
      const absCommand = isRelative ? String.fromCharCode(commandCode - 32) : pathCommand;
      const absoluteSegment = isRelative ? absolutizeSegment(seg, index, lastX, lastY) : seg;
      const normalSegment =
        absCommand === "V"
          ? ["L", lastX, absoluteSegment[1]]
          : absCommand === "H"
            ? ["L", absoluteSegment[1], lastY]
            : absoluteSegment;
      [pathCommand] = normalSegment;
      if (absCommand !== "T" && absCommand !== "Q") {
        paramQX = null;
        paramQY = null;
      }
      if (pathCommand === "M") {
        [, mx, my] = normalSegment;
        minX = mx;
        minY = my;
        maxX = mx;
        maxY = my;
      } else if (pathCommand === "L")
        [minX, minY, maxX, maxY] = getLineBBox(lastX, lastY, normalSegment[1], normalSegment[2]);
      else if (pathCommand === "A")
        [minX, minY, maxX, maxY] = getArcBBox(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
          normalSegment[5],
          normalSegment[6],
          normalSegment[7],
        );
      else if (pathCommand === "S") {
        const cp1x = paramX1 * 2 - paramX2;
        const cp1y = paramY1 * 2 - paramY2;
        [minX, minY, maxX, maxY] = getCubicBBox(
          lastX,
          lastY,
          cp1x,
          cp1y,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
        );
      } else if (pathCommand === "C")
        [minX, minY, maxX, maxY] = getCubicBBox(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
          normalSegment[5],
          normalSegment[6],
        );
      else if (pathCommand === "T") {
        paramQX = paramQX === null ? lastX : paramX1 * 2 - paramQX;
        paramQY = paramQY === null ? lastY : paramY1 * 2 - paramQY;
        [minX, minY, maxX, maxY] = getQuadBBox(
          lastX,
          lastY,
          paramQX,
          paramQY,
          normalSegment[1],
          normalSegment[2],
        );
      } else if (pathCommand === "Q") {
        paramQX = normalSegment[1];
        paramQY = normalSegment[2];
        [minX, minY, maxX, maxY] = getQuadBBox(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
        );
      } else if (pathCommand === "Z") [minX, minY, maxX, maxY] = getLineBBox(lastX, lastY, mx, my);
      xMin = min(minX, xMin);
      yMin = min(minY, yMin);
      xMax = max(maxX, xMax);
      yMax = max(maxY, yMax);
      if (pathCommand === "Z") {
        paramX1 = mx;
        paramY1 = my;
      } else {
        const segLen = normalSegment.length;
        paramX1 = normalSegment[segLen - 2];
        paramY1 = normalSegment[segLen - 1];
      }
      if (pathCommand === "C") {
        paramX2 = normalSegment[3];
        paramY2 = normalSegment[4];
      } else if (pathCommand === "S") {
        paramX2 = normalSegment[1];
        paramY2 = normalSegment[2];
      } else {
        paramX2 = paramX1;
        paramY2 = paramY1;
      }
    });
    const width = xMax - xMin;
    const height = yMax - yMin;
    return {
      width,
      height,
      x: xMin,
      y: yMin,
      x2: xMax,
      y2: yMax,
      cx: xMin + width / 2,
      cy: yMin + height / 2,
      cz: Math.max(width, height) + Math.min(width, height) / 2,
    };
  };
  /**
   * Measures every segment of a path in a single pass.
   *
   * This is the one source of truth for the length math: it absolutises relative
   * segments, rewrites `H`/`V` to `L` and carries the reflectable control-point
   * state for `S`/`T`, exactly like `getTotalLength` does. Every consumer that
   * needs per-segment lengths reads them from here so they cannot disagree with
   * each other.
   *
   * @param pathInput - the target path string or `PathArray`
   * @returns the measured segments, in path order
   */
  const measureSegments = (pathInput) => {
    const path = parsePathString(pathInput);
    const measures = [];
    let paramX1 = 0;
    let paramY1 = 0;
    let paramX2 = 0;
    let paramY2 = 0;
    let paramQX = null;
    let paramQY = null;
    let pathCommand = "M";
    let mx = 0;
    let my = 0;
    let totalLength = 0;
    iterate(path, (seg, index, lastX, lastY) => {
      pathCommand = seg[0];
      const absCommand = pathCommand.toUpperCase();
      const absoluteSegment =
        absCommand !== pathCommand ? absolutizeSegment(seg, index, lastX, lastY) : seg;
      const normalSegment =
        absCommand === "V"
          ? ["L", lastX, absoluteSegment[1]]
          : absCommand === "H"
            ? ["L", absoluteSegment[1], lastY]
            : absoluteSegment;
      pathCommand = normalSegment[0];
      if (!"TQ".includes(absCommand)) {
        paramQX = null;
        paramQY = null;
      }
      let length = 0;
      let geometry = normalSegment;
      if (pathCommand === "M") {
        mx = normalSegment[1];
        my = normalSegment[2];
      } else if (pathCommand === "L")
        length = getLineLength(lastX, lastY, normalSegment[1], normalSegment[2]);
      else if (pathCommand === "A")
        length = getArcLength(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
          normalSegment[5],
          normalSegment[6],
          normalSegment[7],
        );
      else if (pathCommand === "S") {
        const cp1x = paramX1 * 2 - paramX2;
        const cp1y = paramY1 * 2 - paramY2;
        geometry = [
          "C",
          cp1x,
          cp1y,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
        ];
        length = getCubicLength(
          lastX,
          lastY,
          cp1x,
          cp1y,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
        );
      } else if (pathCommand === "C")
        length = getCubicLength(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
          normalSegment[5],
          normalSegment[6],
        );
      else if (pathCommand === "T") {
        paramQX = paramQX === null ? lastX : paramX1 * 2 - paramQX;
        paramQY = paramQY === null ? lastY : paramY1 * 2 - paramQY;
        geometry = ["Q", paramQX, paramQY, normalSegment[1], normalSegment[2]];
        length = getQuadLength(lastX, lastY, paramQX, paramQY, normalSegment[1], normalSegment[2]);
      } else if (pathCommand === "Q") {
        paramQX = normalSegment[1];
        paramQY = normalSegment[2];
        length = getQuadLength(
          lastX,
          lastY,
          normalSegment[1],
          normalSegment[2],
          normalSegment[3],
          normalSegment[4],
        );
      } else if (pathCommand === "Z") length = getLineLength(lastX, lastY, mx, my);
      const endX = pathCommand === "Z" ? mx : geometry[geometry.length - 2];
      const endY = pathCommand === "Z" ? my : geometry[geometry.length - 1];
      measures.push({
        segment: seg,
        index,
        length,
        lengthAtSegment: totalLength,
        startX: lastX,
        startY: lastY,
        endX,
        endY,
        geometry,
      });
      totalLength += length;
      if (pathCommand === "Z") {
        paramX1 = mx;
        paramY1 = my;
      } else {
        paramX1 = normalSegment[normalSegment.length - 2];
        paramY1 = normalSegment[normalSegment.length - 1];
      }
      if (pathCommand === "C") {
        paramX2 = normalSegment[3];
        paramY2 = normalSegment[4];
      } else if (pathCommand === "S") {
        paramX2 = normalSegment[1];
        paramY2 = normalSegment[2];
      } else {
        paramX2 = paramX1;
        paramY2 = paramY1;
      }
    });
    return measures;
  };
  /**
   * Returns the total length of a path, equivalent to `shape.getTotalLength()`.
   *
   * @param pathInput - The target path string or PathArray
   * @returns the total length of the path
   *
   * @example
   * ```ts
   * getTotalLength('M0 0L100 0L100 100L0 100Z')
   * // => 400
   * ```
   */
  const getTotalLength$1 = (pathInput) => {
    const measures = measureSegments(pathInput);
    const last = measures[measures.length - 1];
    return last ? last.lengthAtSegment + last.length : 0;
  };
  /** Small threshold value used for floating-point distance comparisons in path calculations. */
  const DISTANCE_EPSILON = 1e-5;
  /**
   * Measures every segment of a normalized path in a single pass.
   *
   * A normalized path holds absolute `M`, `L`, `C`, `Q`, `A` and `Z` segments
   * only, so no relative offsets and no shorthand control point reflections
   * have to be resolved here — the length of a segment is exactly the length
   * the point lookup at that distance will use.
   *
   * @param path - the normalized path to measure
   * @returns the length table of the path
   */
  const buildPathLengthTable = (path) => {
    var _path$0$slice, _path$;
    const measures = [];
    let x = 0;
    let y = 0;
    let mx = 0;
    let my = 0;
    let totalLength = 0;
    let movetoCount = 0;
    for (const [index, segment] of path.entries()) {
      const command = segment[0];
      const measure = {
        segment,
        index,
        startX: x,
        startY: y,
        endX: x,
        endY: y,
        length: 0,
        lengthAtSegment: totalLength,
        geometry: segment,
      };
      if (command === "M") {
        mx = segment[1];
        my = segment[2];
        measure.endX = mx;
        measure.endY = my;
        movetoCount += 1;
      } else if (command === "L") {
        measure.endX = segment[1];
        measure.endY = segment[2];
        measure.length = getLineLength(x, y, measure.endX, measure.endY);
      } else if (command === "C") {
        measure.endX = segment[5];
        measure.endY = segment[6];
        measure.length = getCubicLength(
          x,
          y,
          segment[1],
          segment[2],
          segment[3],
          segment[4],
          measure.endX,
          measure.endY,
        );
      } else if (command === "Q") {
        measure.endX = segment[3];
        measure.endY = segment[4];
        measure.length = getQuadLength(x, y, segment[1], segment[2], measure.endX, measure.endY);
      } else if (command === "A") {
        measure.endX = segment[6];
        measure.endY = segment[7];
        measure.length = getArcLength(
          x,
          y,
          segment[1],
          segment[2],
          segment[3],
          segment[4],
          segment[5],
          measure.endX,
          measure.endY,
        );
      } else if (command === "Z") {
        measure.endX = mx;
        measure.endY = my;
        measure.length = getLineLength(x, y, mx, my);
      }
      measures.push(measure);
      totalLength += measure.length;
      x = measure.endX;
      y = measure.endY;
    }
    const [startX, startY] =
      (_path$0$slice =
        (_path$ = path[0]) === null || _path$ === void 0 ? void 0 : _path$.slice(1)) !== null &&
      _path$0$slice !== void 0
        ? _path$0$slice
        : [];
    const last = measures[measures.length - 1];
    const isLoop =
      movetoCount === 1 && !!last && Math.hypot(last.endX - startX, last.endY - startY) <= 1e-5;
    return {
      measures,
      totalLength,
      startX,
      startY,
      isLoop,
    };
  };
  /**
   * Builds the length table of a path from the shared measure pass.
   *
   * The measure pass resolves the relative offsets and the shorthand control
   * point reflections of a path and holds the length of every segment, so the
   * table can be built from it without measuring the path a second time. The
   * measures of the pass are the measures of the table: the geometry of a
   * measure is the normalized segment, so the table holds the same segments and
   * the same lengths as the one built from a normalized path.
   *
   * @param segmentMeasures - the measured segments of the path
   * @returns the length table of the path
   */
  const buildPathLengthTableFromMeasures = (segmentMeasures) => {
    var _first$endX, _first$endY;
    let movetoCount = 0;
    for (const measure of segmentMeasures) if (measure.geometry[0] === "M") movetoCount += 1;
    const first = segmentMeasures[0];
    const last = segmentMeasures[segmentMeasures.length - 1];
    const startX =
      (_first$endX = first === null || first === void 0 ? void 0 : first.endX) !== null &&
      _first$endX !== void 0
        ? _first$endX
        : 0;
    const startY =
      (_first$endY = first === null || first === void 0 ? void 0 : first.endY) !== null &&
      _first$endY !== void 0
        ? _first$endY
        : 0;
    return {
      measures: segmentMeasures,
      totalLength: last ? last.lengthAtSegment + last.length : 0,
      startX,
      startY,
      isLoop:
        movetoCount === 1 && !!last && Math.hypot(last.endX - startX, last.endY - startY) <= 1e-5,
    };
  };
  /**
   * Returns the point of a measured path at a given distance.
   *
   * The segment is found with a binary search over the accumulated lengths:
   * it is the last segment whose accumulated length is still below the
   * distance, which is the same segment the linear walk over the path would
   * have stopped at.
   *
   * @param table - the length table of the path
   * @param distance - the distance along the path
   * @returns the requested {x, y} point coordinates
   */
  const getPointAtTable = (table, distance) => {
    const { measures, startX, startY } = table;
    if (!measures.length)
      return {
        x: 0,
        y: 0,
      };
    if (typeof distance !== "number" || Number.isNaN(distance) || distance < 1e-5)
      return {
        x: startX,
        y: startY,
      };
    let low = 0;
    let high = measures.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (measures[mid].lengthAtSegment < distance) low = mid;
      else high = mid - 1;
    }
    const measure = measures[low];
    const { geometry: segment, startX: x1, startY: y1, endX, endY } = measure;
    const command = segment[0];
    const offset = distance - measure.lengthAtSegment;
    if (command === "M")
      return {
        x: endX,
        y: endY,
      };
    if (command === "L") return getPointAtLineLength(x1, y1, endX, endY, offset);
    if (command === "C")
      return getPointAtCubicLength(
        x1,
        y1,
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        endX,
        endY,
        offset,
      );
    if (command === "Q")
      return getPointAtQuadLength(x1, y1, segment[1], segment[2], endX, endY, offset);
    if (command === "A")
      return getPointAtArcLength(
        x1,
        y1,
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        segment[5],
        endX,
        endY,
        offset,
      );
    return getPointAtLineLength(x1, y1, endX, endY, offset);
  };
  /**
   * Returns a value without a negative zero.
   *
   * The negative zero is a valid number, but it is a surprise in a result:
   * `Object.is(-0, 0)` is false, so a deep comparison of two equal frames
   * would fail.
   *
   * @param value the value to clean
   * @returns the value without a negative zero
   */
  const cleanZero = (value) => (value === 0 ? 0 : value);
  /**
   * Returns the unit vector of a direction.
   *
   * A direction without a length has no unit vector, so the zero vector is
   * returned for it.
   *
   * @param x the X component of the direction
   * @param y the Y component of the direction
   * @returns the unit vector of the direction
   */
  const normalizeVector = (x, y) => {
    const length = Math.sqrt(x * x + y * y);
    return length > 0
      ? {
          x: cleanZero(x / length),
          y: cleanZero(y / length),
        }
      : {
          x: 0,
          y: 0,
        };
  };
  /**
   * Returns the frame of a point with a given direction.
   *
   * The normal is the left normal of the tangent, so it points to the left of
   * the direction of the path, and the angle is the angle of the tangent in
   * degrees, in the `-180` to `180` range.
   *
   * @param point the point of the frame
   * @param x the X component of the direction
   * @param y the Y component of the direction
   * @returns the frame of the point
   */
  const frameFrom = (point, x, y) => {
    const tangent = normalizeVector(x, y);
    return {
      point: {
        x: cleanZero(point.x),
        y: cleanZero(point.y),
      },
      tangent,
      normal: {
        x: cleanZero(-tangent.y),
        y: cleanZero(tangent.x),
      },
      angle: (Math.atan2(tangent.y, tangent.x) * 180) / Math.PI,
    };
  };
  /**
   * Returns the frame of a line segment at a given distance.
   *
   * @param startX the X coordinate the segment starts at
   * @param startY the Y coordinate the segment starts at
   * @param endX the X coordinate the segment ends at
   * @param endY the Y coordinate the segment ends at
   * @param offset the distance from the start of the segment
   * @param length the length of the segment
   * @returns the frame of the segment
   */
  const lineFrame = (startX, startY, endX, endY, offset, length) => {
    const dx = endX - startX;
    const dy = endY - startY;
    const ratio = length > 0 ? Math.min(Math.max(offset / length, 0), 1) : 0;
    return frameFrom(
      {
        x: startX + dx * ratio,
        y: startY + dy * ratio,
      },
      dx,
      dy,
    );
  };
  /**
   * Returns the frame of a cubic Bezier segment at a given distance.
   *
   * The `t` ratio of the point is found once and shared with the tangent, so
   * the point and the frame always describe the very same spot on the curve.
   *
   * @param coords the coordinates of the segment
   * @param offset the distance from the start of the segment
   * @param length the length of the segment
   * @returns the frame of the segment
   */
  const cubicFrame = (coords, offset, length) => {
    const t = offset <= 0 ? 0 : offset >= length ? 1 : getTAtBezierLength(coords, offset);
    const point = getPointAtCubicSegmentLength(coords, t);
    const derivative = computeBezier(deriveBezier(getBezierPoints(coords))[0], t);
    return frameFrom(point, derivative.x, derivative.y);
  };
  /**
   * Returns the frame of a quadratic Bezier segment at a given distance.
   *
   * @param coords the coordinates of the segment
   * @param offset the distance from the start of the segment
   * @param length the length of the segment
   * @returns the frame of the segment
   */
  const quadFrame = (coords, offset, length) => {
    const t = offset <= 0 ? 0 : offset >= length ? 1 : getTAtBezierLength(coords, offset);
    const point = getPointAtQuadSegmentLength(coords, t);
    const derivative = computeBezier(deriveBezier(getBezierPoints(coords))[0], t);
    return frameFrom(point, derivative.x, derivative.y);
  };
  /**
   * Returns the frame of an elliptical arc segment at a given distance.
   *
   * The parametric angle of the arc is found once and shared with the tangent,
   * which is the derivative of the ellipse at that angle.
   *
   * @param startX the X coordinate the segment starts at
   * @param startY the Y coordinate the segment starts at
   * @param RX the radius on X axis
   * @param RY the radius on Y axis
   * @param rotation the ellipse rotation in degrees
   * @param LAF the large arc flag
   * @param SF the sweep flag
   * @param endX the X coordinate the segment ends at
   * @param endY the Y coordinate the segment ends at
   * @param offset the distance from the start of the segment
   * @param length the length of the segment
   * @returns the frame of the segment
   */
  const arcFrame = (startX, startY, RX, RY, rotation, LAF, SF, endX, endY, offset, length) => {
    const { center, rx, ry, startAngle, endAngle } = getArcProps(
      startX,
      startY,
      RX,
      RY,
      rotation,
      LAF,
      SF,
      endX,
      endY,
    );
    if (rx === 0 || ry === 0) return lineFrame(startX, startY, endX, endY, offset, length);
    const sweepAngle = endAngle - startAngle;
    const { PI, cos, sin } = Math;
    const xRotRad = (((rotation % 360) + 360) % 360) * (PI / 180);
    const tangentAt = (alpha) => {
      const cosA = cos(alpha);
      const sinA = sin(alpha);
      return {
        x: -cos(xRotRad) * rx * sinA - sin(xRotRad) * ry * cosA,
        y: -sin(xRotRad) * rx * sinA + cos(xRotRad) * ry * cosA,
      };
    };
    const pointAt = (alpha) => {
      const ellipseX = rx * cos(alpha);
      const ellipseY = ry * sin(alpha);
      return {
        x: cos(xRotRad) * ellipseX - sin(xRotRad) * ellipseY + center.x,
        y: sin(xRotRad) * ellipseX + cos(xRotRad) * ellipseY + center.y,
      };
    };
    if (length <= 0)
      return frameFrom(
        {
          x: startX,
          y: startY,
        },
        0,
        0,
      );
    const direction = sweepAngle < 0 ? -1 : 1;
    if (offset <= 0) {
      const tangent = tangentAt(startAngle);
      return frameFrom(
        {
          x: startX,
          y: startY,
        },
        direction * tangent.x,
        direction * tangent.y,
      );
    }
    if (offset >= length) {
      const tangent = tangentAt(endAngle);
      return frameFrom(
        {
          x: endX,
          y: endY,
        },
        direction * tangent.x,
        direction * tangent.y,
      );
    }
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 25; i += 1) {
      const mid = (lo + hi) / 2;
      if (Math.abs(arcLengthBetween(rx, ry, startAngle, startAngle + sweepAngle * mid)) < offset)
        lo = mid;
      else hi = mid;
    }
    const alpha = startAngle + sweepAngle * ((lo + hi) / 2);
    const tangent = tangentAt(alpha);
    return frameFrom(pointAt(alpha), direction * tangent.x, direction * tangent.y);
  };
  /**
   * Returns the frame of a path segment at a given distance.
   *
   * The segment has to be an absolute one, with the shorthand commands
   * expanded, so the geometry and the length of the segment agree.
   *
   * @param geometry the absolute segment
   * @param startX the X coordinate the segment starts at
   * @param startY the Y coordinate the segment starts at
   * @param endX the X coordinate the segment ends at
   * @param endY the Y coordinate the segment ends at
   * @param offset the distance from the start of the segment
   * @param length the length of the segment
   * @returns the frame of the segment
   */
  const getSegmentFrame = (geometry, startX, startY, endX, endY, offset, length) => {
    const command = geometry[0];
    if (command === "M")
      return frameFrom(
        {
          x: endX,
          y: endY,
        },
        0,
        0,
      );
    if (command === "L" || command === "Z")
      return lineFrame(startX, startY, endX, endY, offset, length);
    if (command === "C") {
      const coords = [
        startX,
        startY,
        geometry[1],
        geometry[2],
        geometry[3],
        geometry[4],
        endX,
        endY,
      ];
      return cubicFrame(coords, offset, length);
    }
    if (command === "Q") {
      const coords = [startX, startY, geometry[1], geometry[2], endX, endY];
      return quadFrame(coords, offset, length);
    }
    return arcFrame(
      startX,
      startY,
      geometry[1],
      geometry[2],
      geometry[3],
      geometry[4],
      geometry[5],
      endX,
      endY,
      offset,
      length,
    );
  };
  /**
   * Returns the length of a measured segment.
   *
   * The length is taken from the accumulated lengths, the total up to the
   * segment minus the total before it, and not from the length the segment
   * was measured with: the two differ in the last bits, and this keeps the
   * result identical to the one the previous implementation returned.
   *
   * @param measure - the measured segment
   * @returns the length of the segment
   */
  const segmentLength = (measure) =>
    measure.lengthAtSegment + measure.length - measure.lengthAtSegment;
  /**
   * Returns the frame of a measured segment at a given distance.
   *
   * @param measure - the measured segment
   * @param offset - the distance from the start of the segment
   * @returns the frame of the segment
   */
  const frameOf = (measure, offset = 0) => {
    if (!measure)
      return {
        point: {
          x: 0,
          y: 0,
        },
        tangent: {
          x: 0,
          y: 0,
        },
        normal: {
          x: 0,
          y: 0,
        },
        angle: 0,
      };
    return getSegmentFrame(
      measure.geometry,
      measure.startX,
      measure.startY,
      measure.endX,
      measure.endY,
      offset,
      measure.length,
    );
  };
  const getPropertiesFromMeasure = (measure, offset) => ({
    segment: measure.segment,
    index: measure.index,
    length: segmentLength(measure),
    lengthAtSegment: measure.lengthAtSegment,
    ...frameOf(measure, offset),
  });
  /**
   * Returns the segment, its index and length as well as
   * the length to that segment at a given length in a path.
   *
   * The point at the given length is returned with the frame of the path at
   * that point: the unit tangent vector, the unit normal vector and the angle
   * of the tangent in degrees.
   *
   * @param measures - the measured segments of the path
   * @param distance - the given length
   * @returns the requested properties
   */
  const getPropertiesFromMeasures = (measures, distance) => {
    var _measures$0$segment, _measures$;
    const lastIndex = measures.length - 1;
    const segment =
      (_measures$0$segment =
        (_measures$ = measures[0]) === null || _measures$ === void 0
          ? void 0
          : _measures$.segment) !== null && _measures$0$segment !== void 0
        ? _measures$0$segment
        : ["M", 0, 0];
    if (lastIndex <= 0 || !distance || distance < 0)
      return {
        segment,
        index: 0,
        length: 0,
        lengthAtSegment: 0,
        ...frameOf(measures[0]),
      };
    const last = measures[lastIndex];
    if (distance >= last.lengthAtSegment + last.length)
      return {
        segment: last.segment,
        index: last.index,
        length: segmentLength(last),
        lengthAtSegment: last.lengthAtSegment,
        ...frameOf(last, distance - last.lengthAtSegment),
      };
    let index = 1;
    for (let i = lastIndex; i > 0; i--)
      if (measures[i].lengthAtSegment <= distance) {
        index = i;
        break;
      }
    const measure = measures[index];
    return {
      segment: measure.segment,
      index: measure.index,
      length: segmentLength(measure),
      lengthAtSegment: measure.lengthAtSegment,
      ...frameOf(measure, distance - measure.lengthAtSegment),
    };
  };
  /**
   * Returns the segment, its index and length as well as
   * the length to that segment at a given length in a path.
   *
   * The point at the given length is returned with the frame of the path at
   * that point: the unit tangent vector, the unit normal vector and the angle
   * of the tangent in degrees.
   *
   * @param pathInput target `pathArray`
   * @param distance the given length
   * @returns the requested properties
   */
  const getPropertiesAtLength = (pathInput, distance) => {
    return getPropertiesFromMeasures(measureSegments(pathInput), distance);
  };
  /**
   * The relative difference below which two distances are the same.
   *
   * The distance of a point to a path is squared, so the noise of the floating
   * point arithmetic is relative to the distance itself. A path that runs at
   * a constant distance from the point — a circle around it — has no minimum at
   * all, and the noise of the samples must not be read as one.
   */
  const distanceEpsilon = 1e-7;
  /**
   * The precision of the refinement of the closest point.
   *
   * The precision is relative to the length of the path: a path of a few units
   * needs a finer precision than a path of thousands of units, and the answer
   * of a short path is expected to be as exact as the answer of a long one. The
   * relative floor is capped, so a very long path does not trade the accuracy
   * of its distance for a path-relative length precision.
   */
  const precisionShare = 1e-9;
  const maxPrecisionFloor = 1e-6;
  /**
   * The number of samples of the coarse scan of a short path.
   *
   * The scan of the path is spread over its length, so a short path is sampled
   * more densely than a long one: the place where the path passes closest to
   * the point must not fall between two samples of the scan.
   */
  const minSamples = 64;
  /**
   * The maximum number of samples of the coarse scan of a path.
   *
   * The scan is dense enough to find the place where the path passes closest
   * to the point, but it stays bounded for a long path: the length of the path
   * is divided into this many intervals at most.
   */
  const maxSamples = 4096;
  /**
   * The step of the coarse scan of a long path, in units of length.
   */
  const maxScanStep = 8;
  /**
   * Finds the index of the segment a distance falls into.
   *
   * The segment is the last one whose accumulated length is below the
   * distance, the same segment the lookup of a point at that distance uses.
   *
   * @param measures - the measured segments of the path
   * @param distance - the distance along the path
   * @returns the index of the segment
   */
  const findSegmentIndex$1 = (measures, distance) => {
    if (distance <= 0) return 0;
    let low = 0;
    let high = measures.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (measures[mid].lengthAtSegment <= distance) low = mid;
      else high = mid - 1;
    }
    return low;
  };
  /**
   * Returns the closest point of a straight segment.
   *
   * The projection of the point on the line of the segment is the closest
   * point of the segment when it falls on the segment, and the closest end of
   * the segment when it does not. The projection is computed along the direction
   * of the segment, so a point that is on the segment is answered with itself.
   *
   * @param point - the point to project
   * @param startX - the X coordinate of the start of the segment
   * @param startY - the Y coordinate of the start of the segment
   * @param endX - the X coordinate of the end of the segment
   * @param endY - the Y coordinate of the end of the segment
   * @returns the closest point of the segment and its position on the segment
   */
  const projectOnSegment = (point, startX, startY, endX, endY) => {
    const dx = endX - startX;
    const dy = endY - startY;
    const length = Math.hypot(dx, dy);
    if (!length)
      return {
        point: {
          x: startX,
          y: startY,
        },
        ratio: 0,
      };
    const ratio = ((point.x - startX) * dx + (point.y - startY) * dy) / (length * length);
    const clamped = Math.max(0, Math.min(1, ratio));
    return {
      point: {
        x: startX + dx * clamped,
        y: startY + dy * clamped,
      },
      ratio: clamped,
    };
  };
  /**
   * Returns the point and segment in path closest to a given point as well as
   * the distance to the path stroke.
   *
   * @see https://bl.ocks.org/mbostock/8027637
   *
   * @param pathInput target `pathArray`
   * @param point the given point
   * @returns the requested properties
   */
  const getPropertiesAtPoint = (pathInput, point) => {
    const path = parsePathString(pathInput);
    if (!path.length)
      return {
        closest: {
          x: 0,
          y: 0,
        },
        distance: 1e400,
      };
    const segmentMeasures = measureSegments(path);
    const table = buildPathLengthTableFromMeasures(segmentMeasures);
    const pathLength = table.totalLength;
    const isLoop = table.isLoop;
    const distanceTo = (p) => {
      const dx = p.x - point.x;
      const dy = p.y - point.y;
      return dx * dx + dy * dy;
    };
    const scanStep = pathLength
      ? Math.max(pathLength / maxSamples, Math.min(maxScanStep, pathLength / minSamples))
      : maxScanStep;
    const candidates = [];
    let bestLength = 0;
    let bestDistance = 1e400;
    let bestPoint = {
      x: 0,
      y: 0,
    };
    let previousDistance = 1e400;
    let lastLength = 0;
    let lastDistance = 1e400;
    let lastPoint = {
      x: 0,
      y: 0,
    };
    let lastScannedLength = -1;
    const scan = (scanLength) => {
      if (scanLength <= lastScannedLength) return;
      lastScannedLength = scanLength;
      const scanPoint = getPointAtTable(table, scanLength);
      const scanDistance = distanceTo(scanPoint);
      if (
        lastDistance < scanDistance - scanDistance * distanceEpsilon &&
        lastDistance <= previousDistance + previousDistance * distanceEpsilon
      )
        candidates.push({
          length: lastLength,
          distance: lastDistance,
          point: lastPoint,
        });
      previousDistance = lastDistance;
      lastLength = scanLength;
      lastDistance = scanDistance;
      lastPoint = scanPoint;
      if (scanDistance < bestDistance) {
        bestLength = scanLength;
        bestDistance = scanDistance;
        bestPoint = scanPoint;
      }
    };
    for (const measure of segmentMeasures) {
      const segmentStart = measure.lengthAtSegment;
      const segmentEnd = segmentStart + measure.length;
      for (let scanLength = segmentStart; scanLength < segmentEnd; scanLength += scanStep)
        scan(scanLength);
      scan(segmentEnd);
    }
    if (lastDistance < previousDistance - previousDistance * distanceEpsilon)
      candidates.push({
        length: lastLength,
        distance: lastDistance,
        point: lastPoint,
      });
    const refine = (start) => {
      let { length, distance } = start;
      let closest = start.point;
      let precision = scanStep / 2;
      let beforeLength = 0;
      let afterLength = 0;
      const precisionFloor = Math.min(
        Math.max(pathLength * precisionShare, 1e-9),
        maxPrecisionFloor,
      );
      while (precision > precisionFloor) {
        beforeLength = length - precision;
        afterLength = length + precision;
        if (beforeLength < 0) beforeLength = isLoop ? beforeLength + pathLength : -1;
        if (afterLength > pathLength)
          afterLength = isLoop ? afterLength - pathLength : pathLength + 1;
        const before =
          beforeLength >= 0 && beforeLength <= pathLength
            ? getPointAtTable(table, beforeLength)
            : null;
        const after =
          afterLength >= 0 && afterLength <= pathLength
            ? getPointAtTable(table, afterLength)
            : null;
        const beforeDistance = before ? distanceTo(before) : 1e400;
        const afterDistance = after ? distanceTo(after) : 1e400;
        if (before && beforeDistance < distance) {
          closest = before;
          length = beforeLength;
          distance = beforeDistance;
        } else if (after && afterDistance < distance) {
          closest = after;
          length = afterLength;
          distance = afterDistance;
        } else precision /= 2;
      }
      const measure = segmentMeasures[findSegmentIndex$1(segmentMeasures, length)];
      const command = measure.geometry[0];
      if (command === "L" || command === "Z") {
        const { point: projected, ratio } = projectOnSegment(
          point,
          measure.startX,
          measure.startY,
          measure.endX,
          measure.endY,
        );
        const dx = point.x - projected.x;
        const dy = point.y - projected.y;
        const projectedDistance = dx * dx + dy * dy;
        if (projectedDistance < distance) {
          closest = projected;
          distance = projectedDistance;
          length = measure.lengthAtSegment + ratio * measure.length;
        }
      }
      return {
        closest,
        distance,
        length,
        measure,
      };
    };
    const best = refine({
      length: bestLength,
      distance: bestDistance,
      point: bestPoint,
    });
    let closest = best.closest;
    let closestDistance = best.distance;
    let closestLength = best.length;
    let closestMeasure = best.measure;
    candidates.sort((a, b) => a.distance - b.distance);
    for (const candidate of candidates) {
      const refined = refine(candidate);
      if (refined.distance < closestDistance) {
        closest = refined.closest;
        closestDistance = refined.distance;
        closestLength = refined.length;
        closestMeasure = refined.measure;
      }
    }
    for (const measure of segmentMeasures) {
      const command = measure.geometry[0];
      let projected;
      let ratio = 0;
      if (command === "M")
        projected = {
          x: measure.endX,
          y: measure.endY,
        };
      else if (command === "L" || command === "Z") {
        const projection = projectOnSegment(
          point,
          measure.startX,
          measure.startY,
          measure.endX,
          measure.endY,
        );
        projected = projection.point;
        ratio = projection.ratio;
      } else continue;
      const dx = point.x - projected.x;
      const dy = point.y - projected.y;
      const projectedDistance = dx * dx + dy * dy;
      if (!Number.isFinite(projectedDistance) || projectedDistance >= closestDistance) continue;
      const projectedLength = measure.lengthAtSegment + ratio * measure.length;
      closest = projected;
      closestDistance = projectedDistance;
      closestLength = projectedLength;
      closestMeasure = measure;
    }
    const segment = getPropertiesFromMeasure(
      closestMeasure,
      Math.max(0, Math.min(closestMeasure.length, closestLength - closestMeasure.lengthAtSegment)),
    );
    return {
      closest,
      distance: Math.sqrt(closestDistance),
      segment,
    };
  };
  /**
   * Returns the point in path closest to a given point.
   *
   * @param pathInput target `pathArray`
   * @param point the given point
   * @returns the best match
   */
  const getClosestPoint = (pathInput, point) => {
    return getPropertiesAtPoint(pathInput, point).closest;
  };
  /**
   * Returns the area of a single cubic-bezier segment.
   *
   * http://objectmix.com/graphics/133553-area-closed-bezier-curve.html
   *
   * @param x1 the starting point X
   * @param y1 the starting point Y
   * @param c1x the first control point X
   * @param c1y the first control point Y
   * @param c2x the second control point X
   * @param c2y the second control point Y
   * @param x2 the ending point X
   * @param y2 the ending point Y
   * @returns the area of the cubic-bezier segment
   */
  const getCubicSegArea = (x1, y1, c1x, c1y, c2x, c2y, x2, y2) => {
    return (
      (3 *
        ((y2 - y1) * (c1x + c2x) -
          (x2 - x1) * (c1y + c2y) +
          c1y * (x1 - c2x) -
          c1x * (y1 - c2y) +
          y2 * (c2x + x1 / 3) -
          x2 * (c2y + y1 / 3))) /
      20
    );
  };
  /**
   * Returns the signed area of a shape.
   *
   * @author Jürg Lehni & Jonathan Puckey
   *
   * @see https://github.com/paperjs/paper.js/blob/develop/src/path/Path.js
   *
   * @param path - The shape PathArray
   * @returns The signed area of the shape (positive for clockwise, negative for counter-clockwise)
   *
   * @example
   * ```ts
   * getPathArea([['M', 0, 0], ['L', 100, 0], ['L', 100, 100], ['L', 0, 100], ['Z']])
   * // => 10000 (clockwise square)
   * ```
   */
  const getPathArea = (path) => getCurveArea(pathToCurve$1(path));
  /**
   * Returns the signed area of a path that is already made of cubic beziers.
   *
   * The conversion is the expensive part of the area calculation, so it is
   * kept out of this function: a caller that already has a curve array does
   * not have to convert it a second time.
   *
   * @param path - The curve PathArray
   * @returns The signed area of the shape
   */
  const getCurveArea = (path) => {
    let x = 0;
    let y = 0;
    let len = 0;
    return path
      .map((seg) => {
        switch (seg[0]) {
          case "M":
            [, x, y] = seg;
            return 0;
          default:
            len = getCubicSegArea(x, y, seg[1], seg[2], seg[3], seg[4], seg[5], seg[6]);
            [x, y] = seg.slice(-2);
            return len;
        }
      })
      .reduce((a, b) => a + b, 0);
  };
  /**
   * Check if a path is drawn clockwise and returns true if so,
   * false otherwise.
   *
   * @param path the path string or `pathArray`
   * @returns true when clockwise or false if not
   */
  const getDrawDirection = (path) => {
    return getCurveArea(pathToCurve$1(path)) >= 0;
  };
  /**
   * Parses a path string or PathArray, then iterates the result for:
   * * converting segments to absolute values
   * * converting shorthand commands to their non-shorthand notation
   *
   * @param pathInput - The path string or PathArray
   * @returns The normalized PathArray
   *
   * @example
   * ```ts
   * normalizePath('M10 90s20 -80 40 -80s20 80 40 80')
   * // => [['M', 10, 90], ['C', 10, 90, 30, 10, 50, 10], ['C', 70, 10, 70, 90, 90, 90]]
   * ```
   */
  const normalizePath$1 = (pathInput) => {
    const path = parsePathString(pathInput);
    const params = { ...paramsParser };
    let prevCommand = null;
    return iterate(path, (seg, _, lastX, lastY) => {
      params.x = lastX;
      params.y = lastY;
      const result = normalizeSegment(seg, params, prevCommand);
      const seglen = result.length;
      params.x1 = +result[seglen - 2];
      params.y1 = +result[seglen - 1];
      if (result[0] === "C" || result[0] === "Q") {
        params.x2 = +result[seglen - 4];
        params.y2 = +result[seglen - 3];
      } else {
        params.x2 = null;
        params.y2 = null;
      }
      prevCommand = result[0];
      return result;
    });
  };
  /**
   * Returns [x,y] coordinates of a point at a given length along a path.
   *
   * @param pathInput - The PathArray or path string to look into
   * @param distance - The distance along the path
   * @returns The requested {x, y} point coordinates
   *
   * @example
   * ```ts
   * getPointAtLength('M0 0L100 0L100 100Z', 50)
   * // => { x: 50, y: 0 }
   * ```
   */
  const getPointAtLength$1 = (pathInput, distance) => {
    return getPointAtNormalizedLength(normalizePath$1(pathInput), distance);
  };
  /**
   * Returns [x,y] coordinates of a point at a given length along a path
   * that is already normalized.
   *
   * The normalization is the expensive part of the lookup, so it is kept
   * out of this function: a caller that already has a normalized path does
   * not have to normalize it again for every point it looks up.
   *
   * @param path - The normalized PathArray to look into
   * @param distance - The distance along the path
   * @returns The requested {x, y} point coordinates
   */
  const getPointAtNormalizedLength = (path, distance) => {
    return getPointAtTable(buildPathLengthTable(path), distance);
  };
  /**
   * Returns the segment at a given length.
   *
   * @param pathInput the target `pathArray`
   * @param distance the distance in path to look at
   * @returns the requested segment
   */
  const getSegmentAtLength = (pathInput, distance) => {
    return getPropertiesAtLength(pathInput, distance).segment;
  };
  /**
   * Returns the path segment which contains a given point.
   *
   * @param path the `pathArray` to look into
   * @param point the point of the shape to look for
   * @returns the requested segment
   */
  const getSegmentOfPoint = (path, point) => {
    return getPropertiesAtPoint(path, point).segment;
  };
  /**
   * Iterates an array to check if it's an actual `pathArray`.
   *
   * @param path the `pathArray` to be checked
   * @returns iteration result
   */
  const isPathArray = (path) => {
    return (
      Array.isArray(path) &&
      path.every((seg) => {
        const command = seg === null || seg === void 0 ? void 0 : seg[0];
        if (typeof command !== "string") return false;
        const lk = command.toLowerCase();
        return (
          paramsCounts[lk] === seg.length - 1 &&
          "achlmqstvz".includes(lk) &&
          seg.slice(1).every(Number.isFinite)
        );
      }) &&
      path.length > 0
    );
  };
  /**
   * Iterates an array to check if it's a `pathArray`
   * with all absolute values.
   *
   * @param path the `pathArray` to be checked
   * @returns iteration result
   */
  const isAbsoluteArray = (path) => {
    return isPathArray(path) && path.every(([x]) => x === x.toUpperCase());
  };
  /**
   * Iterates an array to check if it's a `pathArray`
   * with all segments in non-shorthand notation
   * with absolute values.
   *
   * @param path - the array to be checked
   * @returns true if the array is a normalized path array
   */
  const isNormalizedArray = (path) => {
    return isAbsoluteArray(path) && path.every(([pc]) => "ACLMQZ".includes(pc));
  };
  /**
   * Checks if a path is a polygon (only M, L, H, V, Z commands).
   * @param pathArray PathArray (pre-normalize if needed)
   * @returns boolean
   */
  const isPolygonArray = (path) => {
    return isNormalizedArray(path) && path.every(([pc]) => "MLVHZ".includes(pc));
  };
  /**
   * Iterates an array to check if it's a `pathArray`
   * with all C (cubic bezier) segments.
   *
   * @param path the `Array` to be checked
   * @returns iteration result
   */
  const isCurveArray = (path) => {
    return isNormalizedArray(path) && path.every(([pc]) => "MC".includes(pc));
  };
  /**
   * Checks if a given point is in the stroke of a path.
   *
   * Without a width the point has to be on the path itself, within the
   * distance epsilon of it. With a width the stroke is the band around the
   * path: the point is in the stroke when it is at most half the width away
   * from the path. The ends of an open path are treated as if the stroke had
   * round caps, so a point beyond the end of the path is in the stroke too.
   *
   * @param pathInput target path
   * @param point the given `{x,y}` point
   * @param options the options of the test
   * @returns the query result
   *
   * @example
   * ```ts
   * isPointInStroke('M0 0L100 0', { x: 50, y: 0 });
   * // => true
   * isPointInStroke('M0 0L100 0', { x: 50, y: 5 }, { width: 10 });
   * // => true
   * ```
   */
  const isPointInStroke = (pathInput, point, options) => {
    const { width = 0 } = options !== null && options !== void 0 ? options : {};
    if (typeof width !== "number" || !Number.isFinite(width) || width < 0)
      throw TypeError(`${error}: width must be a number greater than or equal to 0`);
    const { distance } = getPropertiesAtPoint(pathInput, point);
    if (!width) return distance < DISTANCE_EPSILON;
    return distance <= width / 2;
  };
  /**
   * Returns the number of intervals a cubic segment is split into.
   *
   * The second differences of the control points bound the distance of the
   * curve to its chord, and the distance of a piece of the curve to the chord
   * of the piece falls with the square of the number of the pieces, so the
   * number of the intervals is the square root of the ratio of the bound to
   * the tolerance.
   *
   * @param coords - the coordinates of the cubic segment
   * @param tolerance - the maximum distance between the curve and its chords
   * @returns the number of intervals
   */
  const getIntervalCount = (coords, tolerance) => {
    const [x1, y1, c1x, c1y, c2x, c2y, x2, y2] = coords;
    const d1 = Math.hypot(x1 - 2 * c1x + c2x, y1 - 2 * c1y + c2y);
    const d2 = Math.hypot(c1x - 2 * c2x + x2, c1y - 2 * c2y + y2);
    const flatness = 0.75 * Math.max(d1, d2);
    if (flatness <= tolerance) return 1;
    return Math.ceil(Math.sqrt(flatness / tolerance));
  };
  /**
   * Flattens a path into polygons, one for every sub-path.
   *
   * The curves of the path are split into chords that stay within the
   * tolerance of the curve, and every sub-path is closed, the way a fill
   * closes an open path.
   *
   * @param path - the curve path to flatten
   * @param tolerance - the maximum distance between the curve and its chords
   * @returns the polygons of the path
   */
  const flattenPath = (path, tolerance) => {
    const polygons = [];
    let points = [];
    let current = {
      x: 0,
      y: 0,
    };
    for (const segment of path) {
      if (segment[0] === "M") {
        if (points.length > 1) polygons.push(points);
        current = {
          x: segment[1],
          y: segment[2],
        };
        points = [current];
        continue;
      }
      const coords = [
        current.x,
        current.y,
        segment[1],
        segment[2],
        segment[3],
        segment[4],
        segment[5],
        segment[6],
      ];
      const count = getIntervalCount(coords, tolerance);
      for (let i = 1; i <= count; i += 1) {
        const point = getPointAtCubicSegmentLength(coords, i / count);
        points.push(point);
      }
      current = {
        x: segment[5],
        y: segment[6],
      };
    }
    if (points.length > 1) polygons.push(points);
    return polygons;
  };
  /**
   * Returns the distance from a point to a line segment.
   *
   * The distance is the one to the segment, not to the infinite line: a point
   * beyond the end of the segment is at the distance to that end.
   *
   * @param point - the point to measure
   * @param start - the start of the segment
   * @param end - the end of the segment
   * @returns the distance from the point to the segment
   */
  const distanceToSegment = (point, start, end) => {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) {
      const px = point.x - start.x;
      const py = point.y - start.y;
      return Math.sqrt(px * px + py * py);
    }
    let ratio = ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared;
    ratio = ratio < 0 ? 0 : ratio > 1 ? 1 : ratio;
    const px = point.x - (start.x + dx * ratio);
    const py = point.y - (start.y + dy * ratio);
    return Math.sqrt(px * px + py * py);
  };
  /**
   * Returns the number of times a ray from a point crosses a polygon.
   *
   * The ray goes to the right, so every edge of the polygon that crosses the
   * height of the point after it is counted. The parity of the count is the
   * answer of the `evenodd` fill rule.
   *
   * @param polygon - the polygon to test
   * @param point - the point to test
   * @returns the number of crossings
   */
  const getPolygonCrossings = (polygon, point) => {
    const { x, y } = point;
    const count = polygon.length;
    let crossings = 0;
    for (let i = 0; i < count; i += 1) {
      const j = (i + 1) % count;
      const current = polygon[i];
      const next = polygon[j];
      if (current.y > y === next.y > y) continue;
      if (x < ((next.x - current.x) * (y - current.y)) / (next.y - current.y) + current.x)
        crossings += 1;
    }
    return crossings;
  };
  /**
   * Returns the winding number of a polygon around a point.
   *
   * Every edge that crosses the height of the point counts, the direction of
   * the crossing decides the sign of the count. The winding number is zero
   * outside of the polygon and it is not zero inside of it, whatever the
   * direction of the polygon is, so its sign is the direction of the shape.
   *
   * @param polygon - the polygon to test
   * @param point - the point to test
   * @returns the winding number
   */
  const getPolygonWindingNumber = (polygon, point) => {
    const { x, y } = point;
    const count = polygon.length;
    let winding = 0;
    for (let i = 0; i < count; i += 1) {
      const j = (i + 1) % count;
      const current = polygon[i];
      const next = polygon[j];
      const side = (next.x - current.x) * (y - current.y) - (next.y - current.y) * (x - current.x);
      if (current.y <= y) {
        if (next.y > y && side > 0) winding += 1;
      } else if (next.y <= y && side < 0) winding -= 1;
    }
    return winding;
  };
  /**
   * Checks if a point is on the boundary of a polygon.
   *
   * @param polygon - the polygon to test
   * @param point - the point to test
   * @param epsilon - the maximum distance to the boundary
   * @returns whether the point is on the boundary
   */
  const isPointOnPolygon = (polygon, point, epsilon) => {
    const count = polygon.length;
    for (let i = 0; i < count; i += 1) {
      const j = (i + 1) % count;
      if (distanceToSegment(point, polygon[i], polygon[j]) <= epsilon) return true;
    }
    return false;
  };
  /**
   * The distance a point can be from the boundary of a shape and still be on it.
   *
   * The tolerance of the flattening is the error of the approximation, not the
   * width of the boundary, so the boundary is tested with a tight distance.
   */
  const boundaryEpsilon = 1e-9;
  /**
   * Checks if a given point is inside a path.
   *
   * The path is flattened into polygons and the point is tested against them
   * with the fill rule of the path: the `nonzero` rule counts the windings of
   * the polygons around the point, the `evenodd` rule counts the crossings of
   * the polygons with a ray from the point. A point on the boundary of the
   * shape is inside of it, the way the browser answers it.
   *
   * The curves of the path are approximated with chords that stay within the
   * tolerance of the curve, so the answer is exact except for the points that
   * are within the tolerance of the boundary of a curve.
   *
   * @param pathInput target path
   * @param point the given `{x,y}` point
   * @param options the options of the test
   * @returns the query result
   *
   * @example
   * ```ts
   * isPointInPath('M0 0L100 0L100 100L0 100Z', { x: 50, y: 50 });
   * // => true
   * ```
   */
  const isPointInPath = (pathInput, point, options) => {
    const { fillRule = "nonzero", tolerance = 0.1 } =
      options !== null && options !== void 0 ? options : {};
    if (fillRule !== "nonzero" && fillRule !== "evenodd")
      throw TypeError(`${error}: fillRule must be "nonzero" or "evenodd"`);
    if (typeof tolerance !== "number" || !Number.isFinite(tolerance) || tolerance <= 0)
      throw TypeError(`${error}: tolerance must be a positive number`);
    const path = pathToCurve$1(pathInput);
    if (!path.length) return false;
    const polygons = flattenPath(path, tolerance);
    let crossings = 0;
    let winding = 0;
    for (const polygon of polygons) {
      if (isPointOnPolygon(polygon, point, boundaryEpsilon)) return true;
      crossings += getPolygonCrossings(polygon, point);
      winding += getPolygonWindingNumber(polygon, point);
    }
    return fillRule === "evenodd" ? crossings % 2 === 1 : winding !== 0;
  };
  /**
   * Iterates an array to check if it's a `pathArray`
   * with relative values.
   *
   * @param path the `pathArray` to be checked
   * @returns iteration result
   */
  const isRelativeArray = (path) => {
    return isPathArray(path) && path.slice(1).every(([pc]) => pc === pc.toLowerCase());
  };
  /**
   * Parses a path string value to determine its validity
   * then returns true if it's valid or false otherwise.
   *
   * @param pathString the path string to be parsed
   * @returns the path string validity
   */
  const isValidPath = (pathString) => {
    if (typeof pathString !== "string" || !pathString.length) return false;
    const path = new PathParser(pathString);
    skipSpaces(path);
    while (path.index < path.max && !path.err.length) scanSegment(path);
    return !path.err.length && !!path.segments.length && "mM".includes(path.segments[0][0]);
  };
  /**
   * Samples points from a path to form a polygon approximation.
   * Collects endpoints of each segment (M start + ends of L/C/etc).
   *
   * @param path `PolygonPathArray` or `CurvePathArray`
   * @returns Array of [x, y] points
   */
  function samplePolygon(path) {
    const points = [];
    let [mx, my] = [0, 0];
    iterate(path, (seg) => {
      const cmd = seg[0];
      if (cmd === "M") {
        [mx, my] = [seg[1], seg[2]];
        points.push([mx, my]);
      } else if (cmd === "L") points.push([seg[1], seg[2]]);
      else if (cmd === "C") points.push([seg[5], seg[6]]);
      else if (cmd === "Q") points.push([seg[3], seg[4]]);
      else if (cmd === "A") points.push([seg[6], seg[7]]);
      else if (cmd === "Z") points.push([mx, my]);
      else throw new TypeError(`${error}: path command "${String(cmd)}" is not supported`);
    });
    return points;
  }
  /**
   * Supported shapes and their specific parameters.
   */
  const shapeParams = {
    line: ["x1", "y1", "x2", "y2"],
    circle: ["cx", "cy", "r"],
    ellipse: ["cx", "cy", "rx", "ry"],
    rect: ["width", "height", "x", "y", "rx", "ry"],
    polygon: ["points"],
    polyline: ["points"],
    glyph: ["d"],
  };
  /**
   * Checks if a value is a DOM Element.
   *
   * @param node - The value to check
   * @returns True if the value is a DOM Element (nodeType === 1)
   */
  const isElement = (node) =>
    node !== void 0 && node !== null && typeof node === "object" && node.nodeType === 1;
  /**
   * Returns a new PathArray from line attributes.
   *
   * @param attr - Shape configuration with x1, y1, x2, y2
   * @returns A new line PathArray
   *
   * @example
   * ```ts
   * getLinePath({ x1: 0, y1: 0, x2: 100, y2: 100 })
   * // => [['M', 0, 0], ['L', 100, 100]]
   * ```
   */
  const getLinePath = (attr) => {
    let { x1, y1, x2, y2 } = attr;
    [x1, y1, x2, y2] = [x1, y1, x2, y2].map((a) => +a);
    return [
      ["M", x1, y1],
      ["L", x2, y2],
    ];
  };
  /**
   * Returns a new PathArray from polyline/polygon attributes.
   *
   * @param attr - Shape configuration with points string
   * @returns A new polygon/polyline PathArray
   *
   * @example
   * ```ts
   * getPolyPath({ type: 'polygon', points: '0,0 100,0 100,100 0,100' })
   * // => [['M', 0, 0], ['L', 100, 0], ['L', 100, 100], ['L', 0, 100], ['z']]
   * ```
   */
  const getPolyPath = (attr) => {
    const pathArray = [];
    const points = (attr.points || "")
      .trim()
      .split(/[\s|,]/)
      .map((a) => +a);
    let index = 0;
    while (index + 1 < points.length) {
      const x = points[index];
      const y = points[index + 1];
      if (Number.isFinite(x) && Number.isFinite(y))
        pathArray.push([pathArray.length ? "L" : "M", x, y]);
      index += 2;
    }
    return attr.type === "polygon" && pathArray.length ? [...pathArray, ["z"]] : pathArray;
  };
  /**
   * Returns a new PathArray from circle attributes.
   *
   * @param attr - Shape configuration with cx, cy, r
   * @returns A circle PathArray
   *
   * @example
   * ```ts
   * getCirclePath({ cx: 50, cy: 50, r: 25 })
   * // => [['M', 25, 50], ['a', 25, 25, 0, 1, 0, 50, 0], ['a', 25, 25, 0, 1, 0, -50, 0]]
   * ```
   */
  const getCirclePath = (attr) => {
    let { cx, cy, r } = attr;
    [cx, cy, r] = [cx, cy, r].map((a) => +a);
    return [
      ["M", cx - r, cy],
      ["a", r, r, 0, 1, 0, 2 * r, 0],
      ["a", r, r, 0, 1, 0, -2 * r, 0],
    ];
  };
  /**
   * Returns a new PathArray from ellipse attributes.
   *
   * @param attr - Shape configuration with cx, cy, rx, ry
   * @returns An ellipse PathArray
   *
   * @example
   * ```ts
   * getEllipsePath({ cx: 50, cy: 50, rx: 30, ry: 20 })
   * // => [['M', 20, 50], ['a', 30, 20, 0, 1, 0, 60, 0], ['a', 30, 20, 0, 1, 0, -60, 0]]
   * ```
   */
  const getEllipsePath = (attr) => {
    let { cx, cy } = attr;
    let rx = attr.rx || 0;
    let ry = attr.ry || rx;
    [cx, cy, rx, ry] = [cx, cy, rx, ry].map((a) => +a);
    return [
      ["M", cx - rx, cy],
      ["a", rx, ry, 0, 1, 0, 2 * rx, 0],
      ["a", rx, ry, 0, 1, 0, -2 * rx, 0],
    ];
  };
  /**
   * Returns a new PathArray from rect attributes.
   *
   * The corners of a rounded rectangle are elliptical arcs, one for every
   * corner, and the radius of the corners follows the rules of the spec: a
   * missing radius takes the value of the other one, an explicit zero
   * disables the rounding and a radius bigger than half of the size of the
   * rectangle is clamped to it.
   *
   * @param attr - Object with x, y, width, height, and optional rx/ry
   * @returns A new PathArray from `<rect>` attributes
   *
   * @example
   * ```ts
   * getRectanglePath({ x: 0, y: 0, width: 100, height: 50, ry: 10 })
   * // => [['M', 10, 0], ['h', 80], ['a', 10, 10, 0, 0, 1, 10, 10], ...]
   * ```
   */
  const getRectanglePath = (attr) => {
    var _ref, _ref2;
    const x = +attr.x || 0;
    const y = +attr.y || 0;
    const w = +attr.width;
    const h = +attr.height;
    const rxValue = attr.rx === void 0 || attr.rx === null ? void 0 : +attr.rx;
    const ryValue = attr.ry === void 0 || attr.ry === null ? void 0 : +attr.ry;
    let rx =
      (_ref = rxValue !== null && rxValue !== void 0 ? rxValue : ryValue) !== null &&
      _ref !== void 0
        ? _ref
        : 0;
    let ry =
      (_ref2 = ryValue !== null && ryValue !== void 0 ? ryValue : rxValue) !== null &&
      _ref2 !== void 0
        ? _ref2
        : 0;
    if (rx > 0 && ry > 0) {
      rx = Math.min(rx, w / 2);
      ry = Math.min(ry, h / 2);
      return [
        ["M", x + rx, y],
        ["h", w - rx * 2],
        ["a", rx, ry, 0, 0, 1, rx, ry],
        ["v", h - ry * 2],
        ["a", rx, ry, 0, 0, 1, -rx, ry],
        ["h", -w + rx * 2],
        ["a", rx, ry, 0, 0, 1, -rx, -ry],
        ["v", -h + ry * 2],
        ["a", rx, ry, 0, 0, 1, rx, -ry],
        ["Z"],
      ];
    }
    return [["M", x, y], ["h", w], ["v", h], ["H", x], ["Z"]];
  };
  /**
   * Returns a new `pathArray` created from attributes of a `<line>`, `<polyline>`,
   * `<polygon>`, `<rect>`, `<ellipse>`, `<circle>`, <path> or `<glyph>`.
   *
   * It can also work with an options object, see the type below
   * @see ShapeOps
   *
   * @param element target shape
   * @returns the newly created `<path>` element
   */
  const shapeToPathArray = (element) => {
    const supportedShapes = Object.keys(shapeParams);
    const targetIsElement = isElement(element);
    const tagName = targetIsElement ? element.tagName : null;
    if (tagName && [...supportedShapes, "path"].every((s) => tagName !== s))
      throw TypeError(`${error}: "${tagName}" is not SVGElement`);
    const type = targetIsElement ? tagName : element.type;
    const shapeAttrs = shapeParams[type];
    const config = { type };
    if (targetIsElement)
      shapeAttrs.forEach((p) => {
        config[p] = element.getAttribute(p);
      });
    else Object.assign(config, element);
    let pathArray = [];
    if (type === "circle") pathArray = getCirclePath(config);
    else if (type === "ellipse") pathArray = getEllipsePath(config);
    else if (["polyline", "polygon"].includes(type)) pathArray = getPolyPath(config);
    else if (type === "rect") pathArray = getRectanglePath(config);
    else if (type === "line") pathArray = getLinePath(config);
    else if (["glyph", "path"].includes(type))
      pathArray = parsePathString(
        targetIsElement ? element.getAttribute("d") || "" : element.d || "",
      );
    if (isPathArray(pathArray) && pathArray.length) return pathArray;
    return false;
  };
  /**
   * Returns a new `<path>` element created from attributes of a `<line>`, `<polyline>`,
   * `<polygon>`, `<rect>`, `<ellipse>`, `<circle>` or `<glyph>`. If `replace` parameter
   * is `true`, it will replace the target. The default `ownerDocument` is your current
   * `document` browser page, if you want to use in server-side using `jsdom`, you can
   * pass the `jsdom` `document` to `ownDocument`.
   *
   * It can also work with an options object, see the type below
   * @see ShapeOps
   *
   * The newly created `<path>` element keeps all non-specific
   * attributes like `class`, `fill`, etc.
   *
   * @param element - Target shape element or shape options object
   * @param replace - Option to replace target element
   * @param ownerDocument - Document for creating the element
   * @returns The newly created `<path>` element, or false if the path is invalid
   *
   * @example
   * ```ts
   * const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
   * circle.setAttribute('cx', '50')
   * circle.setAttribute('cy', '50')
   * circle.setAttribute('r', '25')
   * const path = shapeToPath(circle)
   * path.getAttribute('d')
   * // => 'M50 25A25 25 0 1 1 50 75A25 25 0 1 1 50 25Z'
   * ```
   */
  const shapeToPath = (element, replace, ownerDocument) => {
    const doc = ownerDocument || document;
    const supportedShapes = Object.keys(shapeParams);
    const targetIsElement = isElement(element);
    const tagName = targetIsElement ? element.tagName : null;
    if (tagName === "path") throw TypeError(`${error}: "${tagName}" is already SVGPathElement`);
    if (tagName && supportedShapes.every((s) => tagName !== s))
      throw TypeError(`${error}: "${tagName}" is not SVGElement`);
    const path = doc.createElementNS("http://www.w3.org/2000/svg", "path");
    const type = targetIsElement ? tagName : element.type;
    const shapeAttrs = shapeParams[type];
    const config = { type };
    const round = defaultOptions.round;
    const pathArray = shapeToPathArray(element);
    const description = pathArray && pathArray.length ? pathToString$1(pathArray, round) : "";
    if (targetIsElement) {
      shapeAttrs.forEach((p) => {
        config[p] = element.getAttribute(p);
      });
      for (let i = 0; i < element.attributes.length; i++) {
        const attr = element.attributes[i];
        if (attr && !shapeAttrs.includes(attr.name)) path.setAttribute(attr.name, attr.value);
      }
    } else {
      Object.assign(config, element);
      Object.keys(config).forEach((k) => {
        if (!shapeAttrs.includes(k) && k !== "type")
          path.setAttribute(
            k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`),
            config[k],
          );
      });
    }
    if (isValidPath(description)) {
      path.setAttribute("d", description);
      if (replace && targetIsElement) {
        element.before(path, element);
        element.remove();
      }
      return path;
    }
    return false;
  };
  /**
   * Determines if an SVG path contains multiple subpaths.
   * Accepts path string or PathArray.
   * @param path - 'M10,10 L20,20 Z M30,30 L40,40' → true
   * @returns boolean
   */
  const isMultiPath = (path) => {
    if (typeof path === "string") {
      const matches = path.match(/[Mm]/g);
      return matches ? matches.length > 1 : false;
    }
    if (!Array.isArray(path)) throw new TypeError(error + ": expected string or PathArray");
    if (!isPathArray(path)) return false;
    let moveCount = 0;
    for (const segment of path)
      if (segment[0].toUpperCase() === "M") {
        moveCount++;
        if (moveCount > 1) return true;
      }
    return false;
  };
  /**
   * Checks if a path is a polyline (only M, L, H, V commands).
   * @param pathArray PathArray (pre-normalize if needed)
   * @returns boolean
   */
  function isPolylineArray(path) {
    return isNormalizedArray(path) && path.every(([pc]) => "MLVH".includes(pc));
  }
  /**
   * Check if a PathArray is closed, which means its last segment is a Z.
   * @param path
   * @returns true if the path is closed
   */
  const isClosedPath = (path) => {
    if (!path.length) return false;
    return path[path.length - 1][0].toUpperCase() === "Z";
  };
  /**
   * Shorten a single segment of a `pathArray` object.
   *
   * @param segment the `absoluteSegment` object
   * @param normalSegment the `normalSegment` object
   * @param params the coordinates of the previous segment
   * @param prevCommand the path command of the previous segment
   * @returns the shortened segment
   */
  const shortenSegment = (segment, normalSegment, params, prevCommand) => {
    const [pathCommand] = segment;
    const { round: defaultRound } = defaultOptions;
    const round = typeof defaultRound === "number" ? defaultRound : 4;
    const normalValues = normalSegment.slice(1);
    const { x2, y2, x, y } = params;
    const [nx, ny] = normalValues.slice(-2);
    const result = segment;
    if (!"TQ".includes(pathCommand)) {
      params.qx = null;
      params.qy = null;
    }
    if (pathCommand === "L") {
      if (roundTo(x, round) === roundTo(nx, round)) return ["V", ny];
      else if (roundTo(y, round) === roundTo(ny, round)) return ["H", nx];
    } else if (pathCommand === "C") {
      const [nx1, ny1] = normalValues;
      if (
        "CS".includes(prevCommand) &&
        x2 != null &&
        y2 != null &&
        roundTo(nx1, round) === roundTo(x * 2 - x2, round) &&
        roundTo(ny1, round) === roundTo(y * 2 - y2, round)
      )
        return ["S", normalValues[2], normalValues[3], normalValues[4], normalValues[5]];
    } else if (pathCommand === "Q") {
      const [qx, qy] = normalValues;
      params.qx = qx;
      params.qy = qy;
      if (
        "QT".includes(prevCommand) &&
        x2 != null &&
        y2 != null &&
        roundTo(qx, round) === roundTo(x * 2 - x2, round) &&
        roundTo(qy, round) === roundTo(y * 2 - y2, round)
      )
        return ["T", normalValues[2], normalValues[3]];
    }
    return result;
  };
  /**
   * Rounds the numeric values of a path segment to the specified precision.
   *
   * @param segment - The path segment to round
   * @param roundOption - Number of decimal places
   * @returns The rounded segment
   */
  const roundSegment = (segment, roundOption) => {
    const result = Array.from({ length: segment.length });
    for (let i = 0; i < segment.length; i += 1)
      result[i] = i === 0 ? segment[0] : roundTo(segment[i], roundOption);
    return result;
  };
  /**
   * Returns the length of the string representation of a path segment.
   *
   * The string of a segment is its command followed by its values, without a
   * separator, so its length is the length of the command plus the length of
   * every value. The string itself is not needed to know its length, so it is
   * not built.
   *
   * @param segment - The path segment to measure
   * @returns The length of the string of the segment
   */
  const segmentStringLength = (segment) => {
    let length = String(segment[0]).length;
    for (let i = 1; i < segment.length; i += 1) length += String(segment[i]).length;
    return length;
  };
  /**
   * Optimizes a PathArray:
   * * converts segments to shorthand if possible
   * * selects shortest representation from absolute and relative forms
   *
   * @param pathInput - A path string or PathArray
   * @param roundOption - Number of decimal places for rounding
   * @returns The optimized PathArray
   *
   * @example
   * ```ts
   * optimizePath('M10 10L10 10L90 90', 2)
   * // => [['M', 10, 10], ['v', 0], ['l', 80, 80]]
   * ```
   */
  const optimizePath = (pathInput, roundOption) => {
    const path = pathToAbsolute(pathInput);
    const round = typeof roundOption === "number" && roundOption >= 0 ? roundOption : 2;
    const optimParams = { ...paramsParser };
    const allPathCommands = [];
    let pathCommand = "M";
    let prevCommand = "Z";
    return iterate(path, (seg, i, lastX, lastY) => {
      optimParams.x = lastX;
      optimParams.y = lastY;
      let result = seg;
      pathCommand = seg[0];
      allPathCommands[i] = pathCommand;
      if (i) prevCommand = allPathCommands[i - 1];
      const normalizedSegment = normalizeSegment(seg, optimParams, i ? prevCommand : null);
      if (i) {
        const shortSegment = shortenSegment(seg, normalizedSegment, optimParams, prevCommand);
        const absSegment = roundSegment(shortSegment, round);
        const absLength = segmentStringLength(absSegment);
        const relativeSegment = relativizeSegment(shortSegment, i, lastX, lastY);
        const relSegment = roundSegment(relativeSegment, round);
        result = absLength < segmentStringLength(relSegment) ? absSegment : relSegment;
      }
      const seglen = normalizedSegment.length;
      optimParams.x1 = +normalizedSegment[seglen - 2];
      optimParams.y1 = +normalizedSegment[seglen - 1];
      if (normalizedSegment[0] === "C" || normalizedSegment[0] === "Q") {
        optimParams.x2 = +normalizedSegment[seglen - 4];
        optimParams.y2 = +normalizedSegment[seglen - 3];
      } else {
        optimParams.x2 = null;
        optimParams.y2 = null;
      }
      return result;
    });
  };
  /**
   * Returns the sampled points of the drawable segments of a sub-path.
   *
   * A line gives its two end points, a curve gives `steps` samples spread
   * evenly over its length. The tangent of every sample is the tangent of the
   * path at that point, so the normal of the sample is the direction the path
   * is offset to.
   *
   * The first point of a segment is a corner when the segment follows another
   * one, and the closing segment of a closed sub-path ends with a corner that
   * joins the last segment to the first one.
   *
   * @param measures - the measured segments of the sub-path
   * @param steps - the number of the intervals a curve is sampled with
   * @returns the sampled points of the sub-path
   */
  const getOffsetNodes = (measures, steps) => {
    const nodes = [];
    for (const measure of measures) {
      const command = measure.geometry[0];
      if (command === "M") continue;
      if (measure.length <= 0) continue;
      const isFirst = nodes.length === 0;
      if (command === "L" || command === "Z") {
        const dx = measure.endX - measure.startX;
        const dy = measure.endY - measure.startY;
        const length = Math.sqrt(dx * dx + dy * dy);
        const tx = dx / length;
        const ty = dy / length;
        nodes.push({
          x: measure.startX,
          y: measure.startY,
          tx,
          ty,
          corner: !isFirst,
        });
        nodes.push({
          x: measure.endX,
          y: measure.endY,
          tx,
          ty,
          corner: false,
        });
        continue;
      }
      for (let i = 0; i <= steps; i += 1) {
        const frame = getSegmentFrame(
          measure.geometry,
          measure.startX,
          measure.startY,
          measure.endX,
          measure.endY,
          (measure.length * i) / steps,
          measure.length,
        );
        nodes.push({
          x: frame.point.x,
          y: frame.point.y,
          tx: frame.tangent.x,
          ty: frame.tangent.y,
          corner: !isFirst && i === 0,
        });
      }
    }
    const last = measures[measures.length - 1];
    if (nodes.length && last && last.geometry[0] === "Z") {
      const first = nodes[0];
      nodes.push({
        x: first.x,
        y: first.y,
        tx: first.tx,
        ty: first.ty,
        corner: true,
      });
    }
    return nodes;
  };
  /**
   * The angle of an arc of a round join or a round cap, in radians.
   *
   * The arcs are emitted as straight lines, and the smaller the angle the
   * closer the result is to the arc it stands for.
   */
  const arcStep = Math.PI / 8;
  /**
   * Returns the signed angle between two directions, in radians.
   *
   * The angle is the turn of the path at a corner: it is positive when the
   * path turns towards the positive angle direction, and it is in the `-PI` to
   * `PI` range.
   *
   * @param from - the direction the path comes from
   * @param to - the direction the path goes to
   * @returns the signed angle between the two directions
   */
  const signedTurn = (from, to) => {
    const dot = from.tx * to.tx + from.ty * to.ty;
    const cross = from.tx * to.ty - from.ty * to.tx;
    return Math.atan2(cross, dot);
  };
  /**
   * Returns the intersection of two lines, if they have one.
   *
   * @param x1 - the X coordinate of the first point
   * @param y1 - the Y coordinate of the first point
   * @param dx1 - the X component of the direction of the first line
   * @param dy1 - the Y component of the direction of the first line
   * @param x2 - the X coordinate of the second point
   * @param y2 - the Y coordinate of the second point
   * @param dx2 - the X component of the direction of the second line
   * @param dy2 - the Y component of the direction of the second line
   * @returns the intersection of the two lines, or `null`
   */
  const intersectLines = (x1, y1, dx1, dy1, x2, y2, dx2, dy2) => {
    const denominator = dx1 * dy2 - dy1 * dx2;
    if (Math.abs(denominator) < 1e-12) return null;
    const ratio = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / denominator;
    return [x1 + dx1 * ratio, y1 + dy1 * ratio];
  };
  /**
   * Returns the points of a join between two offset lines.
   *
   * The join is placed on the outer side of a corner, where the two offset
   * lines do not cross: the `miter` join is the intersection of the two
   * lines, the `bevel` join is the straight line between the two offset
   * points and the `round` join is an arc of the offset radius around the
   * corner.
   *
   * @param cornerX - the X coordinate of the corner of the path
   * @param cornerY - the Y coordinate of the corner of the path
   * @param from - the end of the incoming offset line
   * @param to - the start of the outgoing offset line
   * @param distance - the offset distance
   * @param join - the join type
   * @param miterLimit - the ratio of the miter length to the offset distance
   * @returns the points of the join
   */
  const getJoinPoints = (cornerX, cornerY, from, to, distance, join, miterLimit) => {
    if (join === "round") {
      const turn = signedTurn(from, to);
      const startAngle = Math.atan2(from.y - cornerY, from.x - cornerX);
      const steps = Math.max(1, Math.ceil(Math.abs(turn) / arcStep));
      const points = [];
      for (let i = 1; i < steps; i += 1) {
        const angle = startAngle + (turn * i) / steps;
        points.push([cornerX + Math.cos(angle) * distance, cornerY + Math.sin(angle) * distance]);
      }
      return points;
    }
    if (join === "miter") {
      const miter = intersectLines(from.x, from.y, from.tx, from.ty, to.x, to.y, to.tx, to.ty);
      if (miter) {
        if (Math.hypot(miter[0] - cornerX, miter[1] - cornerY) <= miterLimit * distance)
          return [miter];
      }
    }
    return [];
  };
  /**
   * Returns the points of a cap at the end of an open path.
   *
   * The `butt` cap is the straight line between the two offset points, the
   * `square` cap extends the path by the offset distance and the `round` cap
   * is a half circle of the offset radius around the end of the path.
   *
   * @param centerX - the X coordinate of the end of the path
   * @param centerY - the Y coordinate of the end of the path
   * @param from - the first offset point of the cap
   * @param to - the last offset point of the cap
   * @param distance - the offset distance
   * @param cap - the cap type
   * @param extensionX - the X component of the direction the cap extends to
   * @param extensionY - the Y component of the direction the cap extends to
   * @returns the points of the cap
   */
  const getCapPoints = (centerX, centerY, from, to, distance, cap, extensionX, extensionY) => {
    if (cap === "butt") return [];
    if (cap === "square")
      return [
        [from[0] + extensionX * distance, from[1] + extensionY * distance],
        [to[0] + extensionX * distance, to[1] + extensionY * distance],
      ];
    const startAngle = Math.atan2(from[1] - centerY, from[0] - centerX);
    const sweep = -Math.PI;
    const steps = Math.max(1, Math.ceil(Math.abs(sweep) / arcStep));
    const points = [];
    for (let i = 1; i < steps; i += 1) {
      const angle = startAngle + (sweep * i) / steps;
      points.push([centerX + Math.cos(angle) * distance, centerY + Math.sin(angle) * distance]);
    }
    return points;
  };
  /** The sides an offset can be created on. */
  const sides = ["left", "right", "both"];
  /** The join types of an offset. */
  const joins = ["round", "miter", "bevel"];
  /** The cap types of an offset. */
  const caps = ["butt", "square", "round"];
  /**
   * Returns the options of the path offsetting, with the defaults applied.
   *
   * @param options - the options of the offset
   * @returns the resolved options
   */
  const resolveOptions = (options) => {
    const {
      side = "left",
      join = "miter",
      miterLimit = 4,
      cap = "butt",
      steps = 16,
      precision = 4,
    } = options;
    if (!sides.includes(side))
      throw TypeError(`${error}: side must be one of "left", "right" or "both"`);
    if (!joins.includes(join))
      throw TypeError(`${error}: join must be one of "round", "miter" or "bevel"`);
    if (!caps.includes(cap))
      throw TypeError(`${error}: cap must be one of "butt", "square" or "round"`);
    if (typeof miterLimit !== "number" || !Number.isFinite(miterLimit) || miterLimit <= 0)
      throw TypeError(`${error}: miterLimit must be a positive number`);
    if (!Number.isInteger(steps) || steps < 1)
      throw TypeError(`${error}: steps must be an integer greater than 0`);
    if (!Number.isInteger(precision) || precision < 0)
      throw TypeError(`${error}: precision must be an integer of 0 or more`);
    return {
      side,
      join,
      miterLimit,
      cap,
      steps,
      precision,
    };
  };
  /**
   * Groups the measured segments of a path into its sub-paths.
   *
   * @param measures - the measured segments of the path
   * @returns the measured segments of every sub-path
   */
  const groupSubPaths = (measures) => {
    const groups = [];
    let group = [];
    for (const measure of measures) {
      if (measure.geometry[0] === "M" && group.length) {
        groups.push(group);
        group = [];
      }
      group.push(measure);
    }
    if (group.length) groups.push(group);
    return groups;
  };
  /**
   * Returns the offset polyline of one side of a sub-path.
   *
   * Every node is shifted along the normal of the path. At a corner the two
   * offset lines meet: on the outer side of the turn the join is applied, and
   * on the inner side of the turn the offset lines cross before the corner, so
   * the curve is trimmed at their intersection.
   *
   * @param nodes - the sampled points of the sub-path
   * @param side - `1` for the left side of the path, `-1` for the right side
   * @param distance - the offset distance
   * @param options - the resolved options of the offset
   * @param closed - whether the sub-path is closed
   * @returns the points of the offset polyline
   */
  const buildSidePolyline = (nodes, side, distance, options, closed) => {
    const { join, miterLimit } = options;
    const offsets = nodes.map((node) => ({
      x: node.x - side * node.ty * distance,
      y: node.y + side * node.tx * distance,
      tx: node.tx,
      ty: node.ty,
    }));
    const points = [[offsets[0].x, offsets[0].y]];
    for (let i = 1; i < offsets.length; i += 1) {
      const from = offsets[i - 1];
      const to = offsets[i];
      let trimmed = false;
      if (nodes[i].corner) {
        const turn = signedTurn(from, to);
        if (Math.abs(turn) > 1e-9) {
          if (side * turn < 0)
            points.push(
              ...getJoinPoints(nodes[i].x, nodes[i].y, from, to, distance, join, miterLimit),
            );
          else {
            const intersection = intersectLines(
              from.x,
              from.y,
              from.tx,
              from.ty,
              to.x,
              to.y,
              to.tx,
              to.ty,
            );
            if (intersection) {
              points[points.length - 1] = intersection;
              if (closed && i === offsets.length - 1) points[0] = intersection;
              trimmed = true;
            }
          }
        }
      }
      if (!trimmed) {
        const point = [to.x, to.y];
        if (!samePoint(points[points.length - 1], point)) points.push(point);
      }
    }
    return points;
  };
  /**
   * Returns whether two points are the same point.
   *
   * @param a - the first point
   * @param b - the second point
   * @returns whether the points are the same
   */
  const samePoint = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
  /**
   * Returns a coordinate of the result, rounded and without a negative zero.
   *
   * @param value - the coordinate
   * @param precision - the number of the decimals of the result
   * @returns the rounded coordinate
   */
  const roundCoordinate = (value, precision) => cleanZero(roundTo(value, precision));
  /**
   * Returns the segments of an offset polyline.
   *
   * @param points - the points of the polyline
   * @param closed - whether the polyline is closed
   * @param precision - the number of the decimals of the result
   * @returns the segments of the polyline
   */
  const toSegments$1 = (points, closed, precision) => {
    const last = points[points.length - 1];
    const list =
      closed && points.length > 1 && samePoint(points[0], last) ? points.slice(0, -1) : points;
    const segments = [];
    if (!list.length) return segments;
    segments.push([
      "M",
      roundCoordinate(list[0][0], precision),
      roundCoordinate(list[0][1], precision),
    ]);
    for (let i = 1; i < list.length; i += 1)
      segments.push([
        "L",
        roundCoordinate(list[i][0], precision),
        roundCoordinate(list[i][1], precision),
      ]);
    if (closed) segments.push(["Z"]);
    return segments;
  };
  /**
   * Offsets a path along its normals.
   *
   * The path is sampled along its length, every sample is shifted along the
   * normal of the path and the result is a path of straight lines. The
   * corners of the path are joined with the `join` option, and the ends of an
   * open path are capped with the `cap` option.
   *
   * The `side` option is literal: the left side is the left normal of the
   * direction of travel, the same normal `getPropertiesAtLength()` returns.
   * The `both` side is the outline of the stroke, the band between the two
   * sides of the path.
   *
   * The offset is not cleaned up: an offset distance larger than the local
   * radius of curvature of the path produces a self-crossing curve.
   *
   * @param pathInput - the path string or `PathArray`
   * @param distance - the offset distance
   * @param options - the options of the offset
   * @returns the offset path
   *
   * @example
   * ```ts
   * offsetPath('M0 0L100 0', 10)
   * // => [['M', 0, 10], ['L', 100, 10]]
   * ```
   */
  const offsetPath = (pathInput, distance, options) => {
    if (typeof distance !== "number" || !Number.isFinite(distance))
      throw TypeError(`${error}: distance must be a number`);
    if (distance < 0) throw TypeError(`${error}: distance must be a positive number`);
    const resolved = resolveOptions(options !== null && options !== void 0 ? options : {});
    if (distance === 0) return parsePathString(pathInput);
    const measures = measureSegments(pathInput);
    const groups = groupSubPaths(measures);
    const result = [];
    for (const group of groups) {
      const nodes = getOffsetNodes(group, resolved.steps);
      const last = group[group.length - 1];
      const closed = Boolean(last && last.geometry[0] === "Z");
      if (!nodes.length) {
        const first = group[0];
        result.push(["M", first.endX, first.endY]);
        continue;
      }
      if (resolved.side === "both") {
        const left = buildSidePolyline(nodes, 1, distance, resolved, closed);
        const right = buildSidePolyline(nodes, -1, distance, resolved, closed);
        if (closed) {
          const leftArea = Math.abs(polygonArea(left));
          const rightArea = Math.abs(polygonArea(right));
          const outer = leftArea >= rightArea ? left : right;
          const inner = leftArea >= rightArea ? right : left;
          result.push(...toSegments$1(outer, true, resolved.precision));
          result.push(...toSegments$1([...inner].reverse(), true, resolved.precision));
          continue;
        }
        const start = nodes[0];
        const end = nodes[nodes.length - 1];
        const endCap = getCapPoints(
          end.x,
          end.y,
          left[left.length - 1],
          right[right.length - 1],
          distance,
          resolved.cap,
          end.tx,
          end.ty,
        );
        const startCap = getCapPoints(
          start.x,
          start.y,
          right[0],
          left[0],
          distance,
          resolved.cap,
          -start.tx,
          -start.ty,
        );
        const ring = [...left, ...endCap, ...[...right].reverse(), ...startCap];
        result.push(...toSegments$1(ring, true, resolved.precision));
        continue;
      }
      const side = resolved.side === "left" ? 1 : -1;
      const polyline = buildSidePolyline(nodes, side, distance, resolved, closed);
      result.push(...toSegments$1(polyline, closed, resolved.precision));
    }
    return result;
  };
  /**
   * Joins two paths into a single path with two sub-paths.
   *
   * Both paths have to be valid paths, so they begin with a moveto command,
   * and the result holds absolute values.
   *
   * @param pathA - the first path string or `PathArray`
   * @param pathB - the second path string or `PathArray`
   * @returns the joined path
   *
   * @example
   * ```ts
   * joinPath('M0 0L100 0', 'M0 100L100 100')
   * // => [
   * //   ['M', 0, 0], ['L', 100, 0],
   * //   ['M', 0, 100], ['L', 100, 100]
   * // ]
   * ```
   */
  const joinPath = (pathA, pathB) => {
    const first = pathToAbsolute(parsePathString(pathA));
    const second = pathToAbsolute(parsePathString(pathB));
    return [...first, ...second];
  };
  /**
   * Reverses the segments of a single sub-path and returns a new PathArray
   * with absolute values.
   *
   * @param absolutePath - The absolute PathArray of a single sub-path
   * @returns The reversed PathArray
   */
  const reverseSubPath$1 = (absolutePath) => {
    const normalizedPath = normalizePath$1(absolutePath);
    const pLen = absolutePath.length;
    const isClosed = absolutePath[pLen - 1][0] === "Z";
    const endPoints = [];
    let endX = 0;
    let endY = 0;
    let subX = 0;
    let subY = 0;
    for (const seg of normalizedPath) {
      if (seg[0] === "M") {
        subX = +seg[1];
        subY = +seg[2];
        endX = subX;
        endY = subY;
      } else if (seg[0] === "Z") {
        endX = subX;
        endY = subY;
      } else {
        endX = +seg[seg.length - 2];
        endY = +seg[seg.length - 1];
      }
      endPoints.push([endX, endY]);
    }
    const reversedPath = iterate(absolutePath, (segment, i) => {
      const normalizedSegment = normalizedPath[i];
      const prevSeg = i && absolutePath[i - 1];
      const prevCommand = prevSeg && prevSeg[0];
      const nextSeg = absolutePath[i + 1];
      const nextCommand = nextSeg && nextSeg[0];
      const pathCommand = segment[0];
      const [x, y] = endPoints[i ? i - 1 : pLen - 1];
      let result = segment;
      switch (pathCommand) {
        case "M":
          result = isClosed ? ["Z"] : [pathCommand, x, y];
          break;
        case "A":
          result = [
            pathCommand,
            segment[1],
            segment[2],
            segment[3],
            segment[4],
            segment[5] === 1 ? 0 : 1,
            x,
            y,
          ];
          break;
        case "C":
          if (nextSeg && nextCommand === "S") result = ["S", segment[1], segment[2], x, y];
          else result = [pathCommand, segment[3], segment[4], segment[1], segment[2], x, y];
          break;
        case "S":
          if (nextSeg && nextCommand === "S")
            result = [pathCommand, normalizedSegment[1], normalizedSegment[2], x, y];
          else
            result = [
              "C",
              normalizedSegment[3],
              normalizedSegment[4],
              normalizedSegment[1],
              normalizedSegment[2],
              x,
              y,
            ];
          break;
        case "Q":
          if (nextSeg && nextCommand === "T") result = ["T", x, y];
          else result = [pathCommand, segment[1], segment[2], x, y];
          break;
        case "T": {
          const prevIsQuad = Boolean(prevCommand && "QT".includes(prevCommand));
          if (
            Boolean(nextSeg && nextCommand === "T") ||
            (!prevIsQuad && !(nextSeg && nextCommand === "Q"))
          )
            result = [pathCommand, x, y];
          else result = ["Q", normalizedSegment[1], normalizedSegment[2], x, y];
          break;
        }
        case "Z":
          result = ["M", x, y];
          break;
        case "H":
          result = [pathCommand, x];
          break;
        case "V":
          result = [pathCommand, y];
          break;
        default:
          result = [pathCommand].concat(segment.slice(1, -2), x, y);
      }
      return result;
    });
    return isClosed
      ? reversedPath.reverse()
      : [reversedPath[0]].concat(reversedPath.slice(1).reverse());
  };
  /**
   * Reverses all segments of a PathArray and returns a new PathArray
   * with absolute values.
   *
   * Every sub-path is reversed on its own, so the `M` and the `Z` of a
   * sub-path are swapped with each other and the sub-paths keep their
   * original order.
   *
   * @param pathInput - The source PathArray
   * @returns The reversed PathArray
   *
   * @example
   * ```ts
   * reversePath([['M', 0, 0], ['L', 100, 0], ['L', 100, 100], ['L', 0, 100], ['Z']])
   * // => [['M', 0, 100], ['L', 100, 100], ['L', 100, 0], ['L', 0, 0], ['Z']]
   * ```
   */
  const reversePath = (pathInput) => {
    const absolutePath = pathToAbsolute(pathInput);
    const subPaths = [];
    let subPath = [];
    for (const segment of absolutePath) {
      if (segment[0] === "M" && subPath.length) {
        subPaths.push(subPath);
        subPath = [];
      }
      subPath.push(segment);
    }
    if (subPath.length) subPaths.push(subPath);
    const reversed = subPaths.map((path) => reverseSubPath$1(path));
    return reversed.length === 1 ? reversed[0] : reversed.flat();
  };
  /**
   * Split a path string or PathArray into an array of sub-paths.
   *
   * In the process, values are converted to absolute
   * for visual consistency.
   *
   * A path must begin with a moveto command, so a path that does not is
   * rejected by the parser.
   *
   * @param pathInput - The source path string or PathArray
   * @returns An array of sub-path PathArrays
   *
   * @example
   * ```ts
   * splitPath('M0 0L100 0ZM200 0L300 0Z')
   * // => [
   * //   [['M', 0, 0], ['L', 100, 0], ['Z']],
   * //   [['M', 200, 0], ['L', 300, 0], ['Z']]
   * // ]
   * ```
   */
  const splitPath$1 = (pathInput) => {
    const composite = [];
    const segments = parsePathString(pathInput);
    let path = [];
    let pi = -1;
    let x = 0;
    let y = 0;
    let mx = 0;
    let my = 0;
    iterate(segments, (seg, _index, prevX, prevY) => {
      const cmd = seg[0];
      const absCommand = cmd.toUpperCase();
      const isRelative = cmd === cmd.toLowerCase();
      const values = seg.slice(1);
      if (absCommand === "M") {
        pi += 1;
        [x, y] = values;
        x += isRelative ? prevX : 0;
        y += isRelative ? prevY : 0;
        mx = x;
        my = y;
        path = [["M", x, y]];
      } else {
        if (absCommand === "Z") {
          x = mx;
          y = my;
        } else if (absCommand === "H") {
          [, x] = seg;
          x += isRelative ? prevX : 0;
        } else if (absCommand === "V") {
          [, y] = seg;
          y += isRelative ? prevY : 0;
        } else {
          [x, y] = seg.slice(-2);
          x += isRelative ? prevX : 0;
          y += isRelative ? prevY : 0;
        }
        path.push(absolutizeSegment(seg, _index, prevX, prevY));
      }
      composite[pi] = path;
    });
    return composite;
  };
  /**
   * Reverses the sub-path at a given index of a path.
   *
   * The other sub-paths are left untouched, and the result holds absolute
   * values.
   *
   * @param pathInput - the path string or `PathArray`
   * @param index - the zero-based index of the sub-path to reverse
   * @returns the path with the sub-path reversed
   *
   * @example
   * ```ts
   * reverseSubPath('M0 0L100 0ZM0 100L100 100', 1)
   * // => [
   * //   ['M', 0, 0], ['L', 100, 0], ['Z'],
   * //   ['M', 100, 100], ['L', 0, 100]
   * // ]
   * ```
   */
  const reverseSubPath = (pathInput, index) => {
    const subPaths = splitPath$1(pathInput);
    if (!Number.isInteger(index) || index < 0 || index >= subPaths.length)
      throw TypeError(`${error}: index must be a number within the range of the sub-paths`);
    const reversed = reversePath(subPaths[index]);
    return [...subPaths.slice(0, index), reversed, ...subPaths.slice(index + 1)].flat();
  };
  /**
   * Returns a transformation matrix to apply to `<path>` elements.
   *
   * @see TransformObject
   *
   * @param transform the `transformObject`
   * @returns a new transformation matrix
   */
  const getSVGMatrix = (transform) => {
    var _transform$origin;
    let matrix = new CSSMatrix();
    const [originX, originY] =
      (_transform$origin = transform.origin) !== null && _transform$origin !== void 0
        ? _transform$origin
        : defaultOptions.origin;
    const { translate, rotate, skew, scale } = transform;
    if (
      Array.isArray(translate) &&
      translate.length >= 2 &&
      translate.every((x) => !Number.isNaN(+x)) &&
      translate.some((x) => x !== 0)
    )
      matrix = matrix.translate(...translate);
    else if (typeof translate === "number" && !Number.isNaN(translate))
      matrix = matrix.translate(translate);
    if (rotate || skew || scale) {
      matrix = matrix.translate(originX, originY);
      if (
        Array.isArray(rotate) &&
        rotate.length >= 2 &&
        rotate.every((x) => !Number.isNaN(+x)) &&
        rotate.some((x) => x !== 0)
      )
        matrix = matrix.rotate(...rotate);
      else if (typeof rotate === "number" && !Number.isNaN(rotate)) matrix = matrix.rotate(rotate);
      if (
        Array.isArray(skew) &&
        skew.length === 2 &&
        skew.every((x) => !Number.isNaN(+x)) &&
        skew.some((x) => x !== 0)
      ) {
        matrix = skew[0] ? matrix.skewX(skew[0]) : matrix;
        matrix = skew[1] ? matrix.skewY(skew[1]) : matrix;
      } else if (typeof skew === "number" && !Number.isNaN(skew)) matrix = matrix.skewX(skew);
      if (
        Array.isArray(scale) &&
        scale.length >= 2 &&
        scale.every((x) => !Number.isNaN(+x)) &&
        scale.some((x) => x !== 1)
      )
        matrix = matrix.scale(...scale);
      else if (typeof scale === "number" && !Number.isNaN(scale)) matrix = matrix.scale(scale);
      matrix = matrix.translate(-originX, -originY);
    }
    return matrix;
  };
  /**
   * Transforms a specified point using a matrix, returning a new
   * Tuple *Object* comprising of the transformed point.
   * Neither the matrix nor the original point are altered.
   *
   * @copyright thednp © 2021
   *
   * @param cssm CSSMatrix instance
   * @param v Tuple
   * @returns the resulting Tuple
   */
  const translatePoint = (cssm, v) => {
    if (cssm.is2D)
      return [
        cssm.a * v[0] + cssm.c * v[1] + cssm.e * v[3],
        cssm.b * v[0] + cssm.d * v[1] + cssm.f * v[3],
        0,
        1,
      ];
    let m = CSSMatrix.Translate(v[0], v[1], v[2]);
    [, , , m.m44] = v;
    m = cssm.multiply(m);
    return [m.m41, m.m42, m.m43, m.m44];
  };
  /**
   * Returns the [x,y] projected coordinates for a given an [x,y] point
   * and an [x,y,z] perspective origin point.
   *
   * Equation found here =>
   * http://en.wikipedia.org/wiki/3D_projection#Diagram
   * Details =>
   * https://stackoverflow.com/questions/23792505/predicted-rendering-of-css-3d-transformed-pixel
   *
   * @param m the transformation matrix
   * @param point2D the initial [x,y] coordinates
   * @param origin the [x,y,z] transform origin
   * @returns the projected [x,y] coordinates
   */
  const projection2d = (m, point2D, origin) => {
    const [originX, originY, originZ] = origin;
    const [x, y, z] = translatePoint(m, [point2D[0], point2D[1], 0, 1]);
    const relativePositionX = x - originX;
    const relativePositionY = y - originY;
    const relativePositionZ = z - originZ;
    const numerator = Math.abs(originZ);
    const denominator = Math.abs(relativePositionZ);
    const factor = numerator === 0 || denominator === 0 ? 1 : numerator / denominator;
    return [relativePositionX * factor + originX, relativePositionY * factor + originY];
  };
  /**
   * Applies a 2D transformation to a `PathArray` in a single pass, without
   * absolutizing or copying each segment, returning a new absolute `PathArray`.
   *
   * @param path the parsed path value
   * @param a the `a` value of the matrix
   * @param b the `b` value of the matrix
   * @param c the `c` value of the matrix
   * @param d the `d` value of the matrix
   * @param e the `e` value of the matrix
   * @param f the `f` value of the matrix
   * @param originX the transform origin `x` value
   * @param originY the transform origin `y` value
   * @returns the transformed absolute path
   */
  const transform2D = (path, a, b, c, d, e, f, originX, originY) => {
    const result = [];
    let x = 0;
    let y = 0;
    let lx = 0;
    let ly = 0;
    let ox = 0;
    let oy = 0;
    let omx = 0;
    let omy = 0;
    for (let i = 0, len = path.length; i < len; i += 1) {
      const seg = path[i];
      const pathCommand = seg[0];
      const commandCode = pathCommand.charCodeAt(0);
      const isRelative = commandCode >= 97;
      const absCommand = isRelative ? String.fromCharCode(commandCode - 32) : pathCommand;
      const outCommand = absCommand;
      if (absCommand === "Z") {
        result.push(["Z"]);
        ox = omx;
        oy = omy;
        continue;
      }
      if (absCommand === "V") {
        const absY = seg[1] + (isRelative ? oy : 0);
        lx = a * ox + c * absY + e - originX + originX;
        ly = b * ox + d * absY + f - originY + originY;
        if (x !== lx && y !== ly) result.push(["L", lx, ly]);
        else if (y === ly) result.push(["H", lx]);
        else if (x === lx) result.push(["V", ly]);
        else result.push(["L", ox, absY]);
        oy = absY;
        x = lx;
        y = ly;
        continue;
      }
      if (absCommand === "H") {
        const absX = seg[1] + (isRelative ? ox : 0);
        lx = a * absX + c * oy + e - originX + originX;
        ly = b * absX + d * oy + f - originY + originY;
        if (x !== lx && y !== ly) result.push(["L", lx, ly]);
        else if (y === ly) result.push(["H", lx]);
        else if (x === lx) result.push(["V", ly]);
        else result.push(["L", absX, oy]);
        ox = absX;
        x = lx;
        y = ly;
        continue;
      }
      if (absCommand === "A") {
        const absX = seg[6] + (isRelative ? ox : 0);
        const absY = seg[7] + (isRelative ? oy : 0);
        const cubics = arcToCubic(ox, oy, seg[1], seg[2], seg[3], seg[4], seg[5], absX, absY);
        const cubicsLen = cubics.length;
        let k = 0;
        if (cubicsLen > 0)
          do {
            const piece = ["C"];
            const end = k + 6;
            for (let j = k; j < end; j += 2) {
              lx = a * cubics[j] + c * cubics[j + 1] + e - originX + originX;
              ly = b * cubics[j] + d * cubics[j + 1] + f - originY + originY;
              piece.push(lx, ly);
            }
            result.push(piece);
            k = end;
          } while (k < cubicsLen);
        else result.push(["C"]);
        if (cubicsLen > 0) {
          ox = cubics[cubicsLen - 2];
          oy = cubics[cubicsLen - 1];
        } else {
          ox = absX;
          oy = absY;
        }
        x = lx;
        y = ly;
        continue;
      }
      if (absCommand === "L") {
        const absX = seg[1] + (isRelative ? ox : 0);
        const absY = seg[2] + (isRelative ? oy : 0);
        lx = a * absX + c * absY + e - originX + originX;
        ly = b * absX + d * absY + f - originY + originY;
        if (x !== lx && y !== ly) result.push(["L", lx, ly]);
        else if (y === ly) result.push(["H", lx]);
        else if (x === lx) result.push(["V", ly]);
        else result.push(["L", absX, absY]);
        ox = absX;
        oy = absY;
        x = lx;
        y = ly;
        continue;
      }
      {
        const piece = [outCommand];
        const segLen = seg.length;
        for (let j = 1; j < segLen; j += 2) {
          const absX = seg[j] + (isRelative ? ox : 0);
          const absY = seg[j + 1] + (isRelative ? oy : 0);
          lx = a * absX + c * absY + e - originX + originX;
          ly = b * absX + d * absY + f - originY + originY;
          piece.push(lx, ly);
        }
        result.push(piece);
        ox = seg[segLen - 2] + (isRelative ? ox : 0);
        oy = seg[segLen - 1] + (isRelative ? oy : 0);
        if (absCommand === "M") {
          omx = ox;
          omy = oy;
        }
        x = lx;
        y = ly;
      }
    }
    return result;
  };
  /**
   * Apply a 2D / 3D transformation to a PathArray.
   *
   * Since SVGElement doesn't support 3D transformation, this function
   * creates a 2D projection of the path element.
   *
   * @param pathInput - The PathArray or path string to transform
   * @param transform - The transform functions object (translate, rotate, skew, scale, origin)
   * @returns The transformed PathArray
   *
   * @example
   * ```ts
   * transformPath('M0 0L100 0L100 100L0 100Z', { translate: [10, 20], scale: 2 })
   * // => [['M', 10, 20], ['H', 210], ['V', 220], ['H', 10], ['Z']]
   * ```
   */
  const transformPath = (pathInput, transform) => {
    var _transform$origin2;
    const path = parsePathString(pathInput);
    const transformProps = transform && Object.keys(transform);
    if (!transform || (transformProps && !transformProps.length)) return path.slice(0);
    const origin = (
      (_transform$origin2 = transform.origin) !== null && _transform$origin2 !== void 0
        ? _transform$origin2
        : defaultOptions.origin
    ).slice(0);
    const matrixInstance = getSVGMatrix({
      ...transform,
      origin,
    });
    if (matrixInstance.isIdentity) return path.slice(0);
    if (matrixInstance.is2D)
      return transform2D(
        path,
        matrixInstance.a,
        matrixInstance.b,
        matrixInstance.c,
        matrixInstance.d,
        matrixInstance.e,
        matrixInstance.f,
        origin[0],
        origin[1],
      );
    let x = 0;
    let y = 0;
    let lx = 0;
    let ly = 0;
    let j = 0;
    let jj = 0;
    return iterate(path, (seg, index, lastX, lastY) => {
      const [pathCommand] = seg;
      const absCommand = pathCommand.toUpperCase();
      const absoluteSegment =
        absCommand !== pathCommand ? absolutizeSegment(seg, index, lastX, lastY) : seg.slice(0);
      let result =
        absCommand === "A"
          ? ["C"].concat(
              arcToCubic(
                lastX,
                lastY,
                absoluteSegment[1],
                absoluteSegment[2],
                absoluteSegment[3],
                absoluteSegment[4],
                absoluteSegment[5],
                absoluteSegment[6],
                absoluteSegment[7],
              ),
            )
          : absCommand === "V"
            ? ["L", lastX, absoluteSegment[1]]
            : absCommand === "H"
              ? ["L", absoluteSegment[1], lastY]
              : absoluteSegment;
      if (result[0] === "C" && result.length > 7) {
        const tempSegment = result.slice(0, 7);
        path.splice(index + 1, 0, ["C"].concat(result.slice(7)));
        result = tempSegment;
      }
      if (result[0] === "L") {
        [lx, ly] = projection2d(matrixInstance, [result[1], result[2]], origin);
        if (x !== lx && y !== ly) result = ["L", lx, ly];
        else if (y === ly) result = ["H", lx];
        else if (x === lx) result = ["V", ly];
      } else
        for (j = 1, jj = result.length; j < jj; j += 2) {
          [lx, ly] = projection2d(matrixInstance, [+result[j], +result[j + 1]], origin);
          result[j] = lx;
          result[j + 1] = ly;
        }
      x = lx;
      y = ly;
      return result;
    });
  };
  /**
   * Reverses all segments of a `pathArray`
   * which consists of only C (cubic-bezier) path commands.
   *
   * @param path the source `pathArray`
   * @returns the reversed `pathArray`
   */
  const reverseCurve = (path) => {
    const rotatedCurve = path
      .slice(1)
      .map((x, i, curveOnly) =>
        !i ? path[0].slice(1).concat(x.slice(1)) : curveOnly[i - 1].slice(-2).concat(x.slice(1)),
      )
      .map((x) => x.map((_, i) => x[x.length - i - 2 * (1 - (i % 2))]))
      .reverse();
    return [["M"].concat(rotatedCurve[0].slice(0, 2))].concat(
      rotatedCurve.map((x) => ["C"].concat(x.slice(2))),
    );
  };
  /**
   * Rounds the values of a `pathArray` instance to
   * a specified amount of decimals and returns it.
   *
   * @param path the source `pathArray`
   * @param roundOption the amount of decimals to round numbers to
   * @returns the resulted `pathArray` with rounded values
   */
  const roundPath$1 = (path, roundOption) => {
    let { round } = defaultOptions;
    round =
      roundOption === "off"
        ? roundOption
        : typeof roundOption === "number" && roundOption >= 0
          ? roundOption
          : typeof round === "number" && round >= 0
            ? round
            : "off";
    if (round === "off") return path.slice(0);
    return iterate(path.slice(0), (segment) => {
      return roundSegment(segment, round);
    });
  };
  /**
   * Splits a normalized path into its sub-paths.
   *
   * A sub-path begins with a moveto command, so the path is split at every
   * moveto: the close segment of a sub-path belongs to the sub-path it closes.
   *
   * @param path - the normalized path to split
   * @returns the sub-paths of the path
   *
   * @example
   * ```ts
   * splitSubPaths([["M", 0, 0], ["L", 10, 0], ["Z"], ["M", 20, 0], ["L", 30, 0]]);
   * // => [
   * //   [["M", 0, 0], ["L", 10, 0], ["Z"]],
   * //   [["M", 20, 0], ["L", 30, 0]],
   * // ]
   * ```
   */
  const splitSubPaths = (path) => {
    const result = [];
    let current = [];
    for (const segment of path)
      if (segment[0] === "M") {
        if (current.length) result.push(current);
        current = [segment];
      } else current.push(segment);
    if (current.length) result.push(current);
    return result;
  };
  /**
   * Returns the number of samples of a segment.
   *
   * The samples are spread over the parameter of the segment, so their number
   * grows with the length of the segment: a straight segment needs none, a
   * curve needs one every step.
   *
   * @param length - the length of the segment
   * @param step - the maximum distance between two samples
   * @returns the number of samples of the segment
   */
  const sampleCount = (length, step) => Math.max(2, Math.ceil(length / step));
  /**
   * Returns the points of a normalized path, sampled along its segments.
   *
   * The samples are the points the simplification measures: they sit on the
   * path itself, so the distance between the path and the result is measured
   * against the path and not against an approximation of it.
   *
   * A straight segment needs no sample of its own, the chord of a straight
   * segment is the segment: the same goes for the close segment, the
   * deviation of a chord from a straight line is at its ends and the ends are
   * the samples of the segments around it.
   *
   * @param path - the normalized path to sample
   * @param step - the maximum distance between two samples
   * @returns the samples of the path, in path order
   */
  const samplePath = (path, step) => {
    const { measures } = buildPathLengthTable(path);
    const samples = [];
    for (const measure of measures) {
      const { geometry: segment, startX, startY, endX, endY, length } = measure;
      const command = segment[0];
      if (command === "Z") {
        samples.push({
          x: endX,
          y: endY,
        });
        continue;
      }
      if (command === "M" || command === "L")
        samples.push({
          x: endX,
          y: endY,
        });
      else if (command === "C") {
        const count = sampleCount(length, step);
        const coords = [startX, startY, segment[1], segment[2], segment[3], segment[4], endX, endY];
        for (let i = 1; i < count; i += 1)
          samples.push(getPointAtCubicSegmentLength(coords, i / count));
        samples.push({
          x: endX,
          y: endY,
        });
      } else if (command === "Q") {
        const count = sampleCount(length, step);
        const coords = [startX, startY, segment[1], segment[2], endX, endY];
        for (let i = 1; i < count; i += 1)
          samples.push(getPointAtQuadSegmentLength(coords, i / count));
        samples.push({
          x: endX,
          y: endY,
        });
      } else {
        const rx = segment[1];
        const ry = segment[2];
        const angle = segment[3];
        if (rx === 0 || ry === 0) {
          samples.push({
            x: endX,
            y: endY,
          });
          continue;
        }
        const {
          center,
          rx: radiusX,
          ry: radiusY,
          startAngle,
          endAngle,
        } = getArcProps(startX, startY, rx, ry, angle, segment[4], segment[5], endX, endY);
        const count = sampleCount(length, step);
        const alpha = (((angle % 360) + 360) % 360) * (Math.PI / 180);
        const sweep = endAngle - startAngle;
        for (let i = 1; i < count; i += 1) {
          const [x, y] = arcPoint(
            center.x,
            center.y,
            radiusX,
            radiusY,
            alpha,
            startAngle + (sweep * i) / count,
          );
          samples.push({
            x,
            y,
          });
        }
        samples.push({
          x: endX,
          y: endY,
        });
      }
    }
    return samples;
  };
  /**
   * Returns the indexes of the points that have to be kept to approximate a
   * polyline within a given tolerance, with the Douglas-Peucker algorithm.
   *
   * The first and the last point of the polyline are always kept, the points
   * in between are kept when they are further from the chord between the two
   * points around them than the tolerance.
   *
   * @see https://en.wikipedia.org/wiki/Ramer-Douglas-Peucker_algorithm
   *
   * @param points - the points of the polyline
   * @param tolerance - the maximum distance from the simplified polyline
   * @returns the indexes of the points to keep, in order
   */
  const douglasPeucker = (points, tolerance) => {
    if (points.length < 3) return points.map((_point, index) => index);
    const keep = points.map(() => false);
    keep[0] = true;
    keep[points.length - 1] = true;
    const stack = [0, points.length - 1];
    while (stack.length) {
      const last = stack.pop();
      const first = stack.pop();
      const start = points[first];
      const end = points[last];
      let maxDistance = 0;
      let index = -1;
      for (let i = first + 1; i < last; i += 1) {
        const distance = distanceToSegment(points[i], start, end);
        if (distance > maxDistance) {
          maxDistance = distance;
          index = i;
        }
      }
      if (index === -1 || maxDistance <= tolerance) continue;
      keep[index] = true;
      const span = last - first;
      const edge = span >> 3;
      if (span > 8 && (index - first < edge || last - index < edge)) {
        const middle = first + (span >> 1);
        keep[middle] = true;
        if (index < middle) stack.push(middle, last, index, middle, first, index);
        else stack.push(index, last, middle, index, first, middle);
      } else stack.push(index, last, first, index);
    }
    return points.map((_point, index) => index).filter((index) => keep[index]);
  };
  const MAX_ITERATIONS = 4;
  const subtract = (a, b) => ({
    x: a.x - b.x,
    y: a.y - b.y,
  });
  const add = (a, b) => ({
    x: a.x + b.x,
    y: a.y + b.y,
  });
  const scale = (point, value) => ({
    x: point.x * value,
    y: point.y * value,
  });
  const dot = (a, b) => a.x * b.x + a.y * b.y;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const normalize = (point) => {
    const length = Math.hypot(point.x, point.y);
    return length
      ? scale(point, 1 / length)
      : {
          x: 0,
          y: 0,
        };
  };
  const negate = (point) => ({
    x: -point.x,
    y: -point.y,
  });
  const chordParameters = (points) => {
    const parameters = [0];
    for (let i = 1; i < points.length; i += 1)
      parameters.push(parameters[i - 1] + distance(points[i - 1], points[i]));
    const total = parameters[parameters.length - 1];
    return parameters.map((parameter) => parameter / total);
  };
  const evaluate = (curve, t) => {
    const u = 1 - t;
    return add(
      add(scale(curve[0], u ** 3), scale(curve[1], 3 * u * u * t)),
      add(scale(curve[2], 3 * u * t * t), scale(curve[3], t ** 3)),
    );
  };
  const generateCurve = (points, parameters, leftTangent, rightTangent) => {
    const first = points[0];
    const last = points[points.length - 1];
    const segmentLength = distance(first, last);
    if (points.length === 2) {
      const handle = segmentLength / 3;
      return [
        first,
        add(first, scale(leftTangent, handle)),
        add(last, scale(rightTangent, handle)),
        last,
      ];
    }
    let c00 = 0;
    let c01 = 0;
    let c11 = 0;
    let x0 = 0;
    let x1 = 0;
    for (let i = 0; i < points.length; i += 1) {
      const t = parameters[i];
      const u = 1 - t;
      const b0 = u ** 3;
      const b1 = 3 * u * u * t;
      const b2 = 3 * u * t * t;
      const b3 = t ** 3;
      const a0 = scale(leftTangent, b1);
      const a1 = scale(rightTangent, b2);
      const tmp = subtract(points[i], add(scale(first, b0 + b1), scale(last, b2 + b3)));
      c00 += dot(a0, a0);
      c01 += dot(a0, a1);
      c11 += dot(a1, a1);
      x0 += dot(a0, tmp);
      x1 += dot(a1, tmp);
    }
    const determinant = c00 * c11 - c01 * c01;
    let alphaLeft = determinant ? (x0 * c11 - x1 * c01) / determinant : 0;
    let alphaRight = determinant ? (c00 * x1 - c01 * x0) / determinant : 0;
    const epsilon = 1e-6 * segmentLength;
    if (alphaLeft < epsilon || alphaRight < epsilon) {
      alphaLeft = segmentLength / 3;
      alphaRight = alphaLeft;
    }
    return [
      first,
      add(first, scale(leftTangent, alphaLeft)),
      add(last, scale(rightTangent, alphaRight)),
      last,
    ];
  };
  const findMaxError = (points, curve, parameters) => {
    let error = 0;
    let split = points.length >> 1;
    for (let i = 1; i < points.length - 1; i += 1) {
      const point = evaluate(curve, parameters[i]);
      const current = (point.x - points[i].x) ** 2 + (point.y - points[i].y) ** 2;
      if (current > error) {
        error = current;
        split = i;
      }
    }
    return {
      error,
      split,
    };
  };
  const refineParameter = (curve, point, parameter) => {
    const t = parameter;
    const u = 1 - t;
    const q = evaluate(curve, t);
    const q1 = add(
      add(
        scale(subtract(curve[1], curve[0]), 3 * u * u),
        scale(subtract(curve[2], curve[1]), 6 * u * t),
      ),
      scale(subtract(curve[3], curve[2]), 3 * t * t),
    );
    const q2 = add(
      scale(add(subtract(curve[2], scale(curve[1], 2)), curve[0]), 6 * u),
      scale(add(subtract(curve[3], scale(curve[2], 2)), curve[1]), 6 * t),
    );
    const difference = subtract(q, point);
    const denominator = dot(q1, q1) + dot(q2, difference);
    return denominator ? t - dot(q1, difference) / denominator : t;
  };
  const reparameterize = (curve, points, parameters) =>
    parameters.map((parameter, index) =>
      index === 0 || index === points.length - 1
        ? parameter
        : refineParameter(curve, points[index], parameter),
    );
  const toSegments = (curves) =>
    curves.map((curve) => [
      "C",
      curve[1].x,
      curve[1].y,
      curve[2].x,
      curve[2].y,
      curve[3].x,
      curve[3].y,
    ]);
  const fitCubic = (points, tolerance) => {
    const error = tolerance * tolerance;
    const curves = [];
    const fit = (range, leftTangent, rightTangent) => {
      const parameters = chordParameters(range);
      let curve = generateCurve(range, parameters, leftTangent, rightTangent);
      let maximum = findMaxError(range, curve, parameters);
      if (maximum.error <= error || range.length === 2) {
        curves.push(curve);
        return;
      }
      let currentParameters = parameters;
      for (let i = 0; i < MAX_ITERATIONS; i += 1) {
        currentParameters = reparameterize(curve, range, currentParameters);
        curve = generateCurve(range, currentParameters, leftTangent, rightTangent);
        maximum = findMaxError(range, curve, currentParameters);
        if (maximum.error <= error) {
          curves.push(curve);
          return;
        }
      }
      const split = maximum.split;
      const centerTangent = normalize(subtract(range[split - 1], range[split + 1]));
      fit(range.slice(0, split + 1), leftTangent, centerTangent);
      fit(range.slice(split), negate(centerTangent), rightTangent);
    };
    fit(
      points,
      normalize(subtract(points[1], points[0])),
      normalize(subtract(points[points.length - 2], points[points.length - 1])),
    );
    return toSegments(curves);
  };
  /**
   * The default tolerance of the simplification.
   */
  const defaultTolerance = 1;
  /**
   * The maximum number of samples of a path.
   *
   * The samples are the measurements of the algorithm, so their number grows
   * with the length of the path and shrinks with the tolerance: a very long
   * path with a very small tolerance would need millions of samples, so the
   * sampling is capped and the step grows to fit.
   */
  const MAX_SAMPLES = 2e4;
  /**
   * The share of the tolerance the samples are spread with.
   *
   * The curve is sampled with a step of a sixteenth of the tolerance, so the
   * deviation of the curve between two samples is a fraction of the tolerance
   * itself: a range is only accepted when the curve stays within four fifths
   * of the tolerance from the chord, so the result cannot exceed it.
   */
  const SAMPLE_SHARE = 16;
  /**
   * The share of the tolerance a range of the path may use.
   *
   * The samples are a discretization of the path, so the deviation between two
   * samples is not measured: the range is accepted at four fifths of the
   * tolerance, so the result stays within the tolerance even when the curve
   * bulges a little between two samples.
   */
  const ACCEPTANCE = 0.8;
  /**
   * Simplifies a path within a geometric tolerance.
   *
   * Straight-line runs are reduced with Douglas-Peucker. Curve runs are fitted
   * with cubic Béziers, while arcs and original curves are preserved whenever
   * fitting would not reduce the segment count. Every source sub-path and its
   * closure are retained.
   *
   * The tolerance is the target geometric error of the sampled fitting. A
   * smaller tolerance keeps more detail, a bigger one removes more.
   *
   * @param pathInput - the target path string or PathArray
   * @param options - the tolerance of the simplification, or the options
   * @returns the simplified path
   *
   * @example
   * ```ts
   * simplifyPath("M0 0L10 0L20 0L30 0", 1)
   * // => [['M', 0, 0], ['L', 30, 0]]
   * ```
   */
  const simplifyPath = (pathInput, options) => {
    var _options$tolerance;
    const tolerance =
      typeof options === "number"
        ? options
        : (_options$tolerance =
              options === null || options === void 0 ? void 0 : options.tolerance) !== null &&
            _options$tolerance !== void 0
          ? _options$tolerance
          : defaultTolerance;
    if (!Number.isFinite(tolerance) || tolerance <= 0)
      throw new TypeError(`${error}: tolerance must be a positive number`);
    const normalized = normalizePath$1(pathInput);
    if (!normalized.length) return [];
    const result = [];
    for (const subPath of splitSubPaths(normalized)) {
      const closed = subPath[subPath.length - 1][0] === "Z";
      const straight = subPath
        .slice(1)
        .every(
          (segment) =>
            segment[0] === "L" ||
            segment[0] === "Z" ||
            (segment[0] === "A" && (segment[1] === 0 || segment[2] === 0)),
        );
      const { totalLength } = buildPathLengthTable(subPath);
      const step = Math.max(tolerance / SAMPLE_SHARE, totalLength / MAX_SAMPLES);
      const samples = samplePath(subPath, step);
      const start = samples[0];
      if (straight) {
        const kept = douglasPeucker(samples, tolerance * ACCEPTANCE);
        result.push(["M", start.x, start.y]);
        const end = closed ? kept.length - 1 : kept.length;
        for (let i = 1; i < end; i += 1) {
          const point = samples[kept[i]];
          result.push(["L", point.x, point.y]);
        }
        if (closed) result.push(["Z"]);
        continue;
      }
      const originalCount = subPath.length - 1 - (closed ? 1 : 0);
      const points = samples.filter(
        (point, index) =>
          index === 0 || point.x !== samples[index - 1].x || point.y !== samples[index - 1].y,
      );
      const curves =
        originalCount > 1 && points.length > 1 ? fitCubic(points, tolerance * ACCEPTANCE) : [];
      if (!curves.length || curves.length >= originalCount) {
        result.push(...subPath);
        continue;
      }
      result.push(["M", start.x, start.y], ...curves);
      if (closed) result.push(["Z"]);
    }
    return result;
  };
  /**
   * Checks a `PathArray` for an unnecessary `Z` segment
   * and returns a copy without it. The input is not modified.
   * In short, if the segment before `Z` extends to `M`,
   * the `Z` segment must be removed.
   *
   * The `pathInput` must be a single path, without
   * sub-paths. For multi-path `<path>` elements,
   * use `splitPath` first and apply this utility on each
   * sub-path separately.
   *
   * @param pathInput the `pathArray` source
   * @returns the fixed path
   */
  const fixPath = (pathInput) => {
    const pathArray = parsePathString(pathInput);
    if (isClosedPath(pathArray)) {
      const normalArray = normalizePath$1(pathArray);
      const length = pathArray.length;
      const segBeforeZ = length - 2;
      const [mx, my] = normalArray[0].slice(1);
      const [x, y] = normalArray[segBeforeZ].slice(-2);
      if (mx === x && my === y) pathArray.splice(length - 1, 1);
    }
    return pathArray;
  };
  /**
   * Split a cubic Bézier into two cubics at parameter t [0–1].
   *
   * @param x1 - Start point X
   * @param y1 - Start point Y
   * @param x2 - First control point X
   * @param y2 - First control point Y
   * @param x3 - Second control point X
   * @param y3 - Second control point Y
   * @param x4 - End point X
   * @param y4 - End point Y
   * @param t - Parameter in range [0, 1] at which to split
   * @returns Array of two cubic segments, each as [x1,y1, x2,y2, x3,y3, x4,y4]
   */
  function splitCubicSegment(x1, y1, x2, y2, x3, y3, x4, y4, t) {
    const [px01, py01] = midPoint$1([x1, y1], [x2, y2], t);
    const [px12, py12] = midPoint$1([x2, y2], [x3, y3], t);
    const [px23, py23] = midPoint$1([x3, y3], [x4, y4], t);
    const [cx0, cy0] = midPoint$1([px01, py01], [px12, py12], t);
    const [cx1, cy1] = midPoint$1([px12, py12], [px23, py23], t);
    const [px, py] = midPoint$1([cx0, cy0], [cx1, cy1], t);
    return [
      [x1, y1, px01, py01, cx0, cy0, px, py],
      [px, py, cx1, cy1, px23, py23, x4, y4],
    ];
  }
  /**
   * Converts any `PolyLineArray`/`PolygonArray` path (closed or open) to an explicit polyline (M + L*).
   * If the path is closed (has Z), the Z is replaced with an explicit L back to the initial M point.
   * This allows uniform processing without special-casing Z.
   *
   * @param path string or PathArray
   * @returns PolylineArray (M + L*) — never contains Z
   */
  const pathToPolyline = (path) => {
    const normal = normalizePath$1(path);
    if (!isPolygonArray(normal) && !isPolylineArray(normal))
      throw TypeError(`${error}: pathValue is not a polyline/polygon`);
    if (!isClosedPath(normal)) return normal;
    const result = [normal[0]];
    const [mx, my] = normal[0].slice(1);
    for (let i = 1; i < normal.length; i++) {
      const seg = normal[i];
      if (seg[0].toUpperCase() === "Z") result.push(["L", mx, my]);
      else result.push(seg);
    }
    return result;
  };
  /**
   * Split a line segment into `count` smaller segments of equal length
   * using the same repeated front-cutting strategy as splitCubicToCount.
   *
   * Does NOT mutate input.
   *
   * @param x1 - Start point X
   * @param y1 - Start point Y
   * @param x2 - End point X
   * @param y2 - End point Y
   * @param count - Number of segments to split into
   * @returns Array of `count` line segments, each as [x1, y1, x2, y2]
   */
  function splitLineToCount(x1, y1, x2, y2, count) {
    if (count <= 1) return [[x1, y1, x2, y2]];
    const result = [];
    let currentX = x1;
    let currentY = y1;
    let i = 0;
    while (i < count) {
      const t = 1 / (count - i);
      const nextX = currentX + t * (x2 - currentX);
      const nextY = currentY + t * (y2 - currentY);
      result.push([currentX, currentY, nextX, nextY]);
      currentX = nextX;
      currentY = nextY;
      i++;
    }
    return result;
  }
  /**
   * Determine the right amount of splits for each segment in a given PathArray
   * and for a target total amount of sub-segments.
   * For a triangle path "M0,0 L600,300 L0,600 Z" we have 3 equal lines,
   * we can easily do 4 splits per line and go to town, however, most triangles
   * are not even so we need to take side lengths into account.
   * @param path The target PathArray
   * @param target The total amount of sub-segments
   * @returns an array of numbers reprezenting the sub-segment count for each segment
   */
  function getPathSplits(path, target) {
    if (!Number.isFinite(target)) throw new TypeError(`${error}: target must be a finite number`);
    if (target < 2) throw new TypeError(`${error}: target must be >= 2`);
    const measures = measureSegments(path);
    const segmentCount = measures.length;
    if (!segmentCount) return [];
    const lengths = measures.map(({ length }) => length);
    const totalLength = lengths.reduce((total, length) => total + length, 0);
    if (!totalLength) return Array(segmentCount).fill(1);
    const effectiveTarget = Math.max(Math.floor(target), segmentCount);
    const idealSegLen = totalLength / effectiveTarget;
    const splits = Array(segmentCount).fill(1);
    let totalAllocated = 1;
    for (let i = 1; i < segmentCount; i += 1) {
      const segLen = lengths[i];
      const desired = segLen > idealSegLen ? Math.round(segLen / idealSegLen) : 1;
      splits[i] = desired;
      totalAllocated += desired;
    }
    let diff = effectiveTarget - totalAllocated;
    if (diff !== 0) {
      const candidates = [];
      for (let i = 1; i < segmentCount; i += 1)
        if (lengths[i] > 0) candidates.push([i, lengths[i]]);
      if (diff < 0) {
        candidates.sort((a, b) => a[1] - b[1]);
        while (diff < 0) {
          let changed = false;
          for (const [index] of candidates)
            if (splits[index] > 1) {
              splits[index] -= 1;
              diff += 1;
              changed = true;
              if (diff === 0) break;
            }
          if (!changed) break;
        }
      } else {
        candidates.sort((a, b) => b[1] - a[1]);
        while (diff > 0)
          for (const [index] of candidates) {
            splits[index] += 1;
            diff -= 1;
            if (diff === 0) break;
          }
      }
    }
    return splits;
  }
  /**
   * Splits a PolylineArray so that it has exactly `target` line segments.
   *
   * @param path - The polyline array to split
   * @param target - The desired number of line segments
   * @returns The modified polyline array with the target segment count
   */
  function splitLinePathToCount(path, target) {
    if (path.length < 2 || target <= 1) return path;
    const splits = getPathSplits(path, target);
    let totalAdded = 0;
    const newPath = [path[0]];
    const pathLen = path.length;
    let currentX = path[0][1];
    let currentY = path[0][2];
    for (let i = 1; i < pathLen; i++) {
      const [endX, endY] = path[i].slice(1);
      const count = splits[i];
      if (count >= 1) {
        const subLines = splitLineToCount(currentX, currentY, endX, endY, count);
        for (const sub of subLines) {
          newPath.push(["L", sub[2], sub[3]]);
          totalAdded++;
        }
      }
      currentX = endX;
      currentY = endY;
    }
    if (newPath.length !== target)
      console.warn(
        `${error}: requested ${target} segments, got ${newPath.length}. Adjusted on last segment.`,
      );
    return newPath;
  }
  /**
   * Split a cubic Bézier into `count` segments of roughly equal parameter length.
   * Does NOT mutate input parameters.
   *
   * @param x1 - Start point X
   * @param y1 - Start point Y
   * @param x2 - First control point X
   * @param y2 - First control point Y
   * @param x3 - Second control point X
   * @param y3 - Second control point Y
   * @param x4 - End point X
   * @param y4 - End point Y
   * @param count - Number of segments to split into
   * @returns Array of `count` cubic segments, each as [x1,y1,x2,y2,x3,y3,x4,y4]
   */
  function splitCubicToCount(x1, y1, x2, y2, x3, y3, x4, y4, count) {
    if (count <= 1) return [[x1, y1, x2, y2, x3, y3, x4, y4]];
    const result = [];
    let cx1 = x1;
    let cy1 = y1;
    let cx2 = x2;
    let cy2 = y2;
    let cx3 = x3;
    let cy3 = y3;
    let cx4 = x4;
    let cy4 = y4;
    let i = 0;
    while (i < count) {
      const t = 1 / (count - i);
      const [first, second] = splitCubicSegment(cx1, cy1, cx2, cy2, cx3, cy3, cx4, cy4, t);
      result.push(first);
      [cx1, cy1, cx2, cy2, cx3, cy3, cx4, cy4] = second;
      i++;
    }
    return result;
  }
  /**
   * Splits a CurveArray so that it has exactly `target` cubic segments.
   *
   * @param path - The curve array to split
   * @param target - The desired number of cubic segments
   * @returns The modified curve array with the target segment count
   */
  function splitCurvePathToCount(path, target) {
    if (path.length < 2 || target <= 1) return path;
    const splits = getPathSplits(path, target);
    let totalAdded = 0;
    const newPath = [path[0]];
    const pathLen = path.length;
    let currentX = path[0][1];
    let currentY = path[0][2];
    for (let i = 1; i < pathLen; i++) {
      const seg = path[i];
      const [endX, endY] = seg.slice(-2);
      const count = splits[i];
      if (count >= 1) {
        const subs = splitCubicToCount(
          currentX,
          currentY,
          seg[1],
          seg[2],
          seg[3],
          seg[4],
          seg[5],
          seg[6],
          count,
        );
        for (const sub of subs) {
          newPath.push(["C", sub[2], sub[3], sub[4], sub[5], sub[6], sub[7]]);
          totalAdded++;
        }
      }
      currentX = endX;
      currentY = endY;
    }
    if (newPath.length !== target)
      console.warn(`${error}: requested ${target} segments, got ${newPath.length}.`);
    return newPath;
  }
  /**
   * Returns a single rotation of a path (line or curve) by shifting the start point.
   * The rotation starts at the end of the segment at `idx` and continues with the
   * following segments, wrapping around the end of the path.
   *
   * @param a PathArray (M + L/C + optional Z) — must be single subpath, normalized
   * @param idx the index of the segment the rotation starts at
   * @returns PathArray — the rotation of the path
   */
  function getRotation(a, idx) {
    const pathLen = a.length;
    const pointCount = pathLen - 1;
    const path = [];
    for (let i = 0; i < pathLen; i++) {
      let oldSegIdx = idx + i;
      let seg;
      if (i === 0 || (a[oldSegIdx] && a[oldSegIdx][0] === "M")) {
        seg = a[oldSegIdx];
        path.push(["M", ...seg.slice(-2)]);
        continue;
      }
      if (oldSegIdx >= pathLen) oldSegIdx -= pointCount;
      path.push(a[oldSegIdx]);
    }
    return path;
  }
  const getSegmentDistanceSquared = (a, b) => {
    let distance = 0;
    for (let i = 1; i < a.length; i += 1) {
      const delta = Number(a[i]) - Number(b[i]);
      distance += delta * delta;
    }
    return distance;
  };
  const getStartDistanceSquared = (a, b) => {
    const dx = Number(a[a.length - 2]) - Number(b[b.length - 2]);
    const dy = Number(a[a.length - 1]) - Number(b[b.length - 1]);
    return dx * dx + dy * dy;
  };
  /**
   * Finds the rotation of `pathA` that matches `pathB` best by minimizing the sum
   * of squared distances between all corresponding coordinates, including the
   * control points of the curves.
   *
   * The rotations are not materialized: the segment at index `j` of the rotation
   * that starts at `idx` is the segment at index `1 + ((idx + i - 1) mod
   * pointCount)` of the source path, so the sum can be computed from the source
   * path alone.
   *
   * A rotation whose running sum is already worse than the best rotation found so
   * far cannot become the best one — the terms of the sum are squared distances,
   * so the sum only grows — and the rotation is dropped right there.
   *
   * The rotations are checked in the order of their first term, the distance
   * between the start of the rotation and the start of the reference path: the
   * rotation that matches best is usually the one that starts closest, so it is
   * usually found early and the rest of the rotations are dropped right away.
   *
   * @param pathA the path to rotate
   * @param pathB the reference path
   * @returns the index of the best rotation
   */
  const getBestRotationIndex = (pathA, pathB) => {
    const pathLen = pathA.length;
    const pointCount = pathLen - 1;
    const firstTerms = [];
    const order = [];
    for (let idx = 0; idx < pathLen; idx++) {
      firstTerms.push(getStartDistanceSquared(pathA[idx], pathB[0]));
      order.push(idx);
    }
    order.sort((a, b) => {
      const first = firstTerms[a];
      const second = firstTerms[b];
      if (first < second) return -1;
      if (first > second) return 1;
      return a - b;
    });
    let bestIndex = 0;
    let minDistanceSq = 1e400;
    for (const idx of order) {
      let sumDistSq = firstTerms[idx];
      if (sumDistSq > minDistanceSq) continue;
      for (let i = 1; i < pathLen; i++) {
        const j = 1 + ((idx + i - 1) % pointCount);
        sumDistSq += getSegmentDistanceSquared(pathA[j], pathB[i]);
        if (sumDistSq > minDistanceSq) break;
      }
      if (sumDistSq < minDistanceSq || (sumDistSq === minDistanceSq && idx < bestIndex)) {
        minDistanceSq = sumDistSq;
        bestIndex = idx;
      }
    }
    return bestIndex;
  };
  /**
   * Finds the best rotation of pathA to match pathB by minimizing the sum of squared distances
   * between corresponding coordinates, including curve control points.
   *
   * Works with both polygon (L) and curve (C) arrays.
   *
   * @param pathA PathArray to rotate (will be modified in rotation options)
   * @param pathB PathArray reference (fixed)
   * @returns PathArray — best rotation of pathA
   */
  function getRotatedPath(pathA, pathB, computedRotations) {
    if (pathA.length !== pathB.length)
      throw new TypeError(
        error + ": paths must have the same number of segments after equalization",
      );
    if (computedRotations) {
      let bestIndex = 0;
      let minDistanceSq = 1e400;
      for (let ri = 0; ri < computedRotations.length; ri++) {
        const rotation = computedRotations[ri];
        let sumDistSq = 0;
        for (let i = 0; i < rotation.length; i++)
          sumDistSq += getSegmentDistanceSquared(rotation[i], pathB[i]);
        if (sumDistSq < minDistanceSq) {
          minDistanceSq = sumDistSq;
          bestIndex = ri;
        }
      }
      return computedRotations[bestIndex];
    }
    return getRotation(pathA, getBestRotationIndex(pathA, pathB));
  }
  /**
   * The share of a span used by the control points of a fallback curve.
   */
  const CONTROL_SHARE = 3;
  /**
   * The distance below which two lengths are the same.
   */
  const LENGTH_EPSILON = 1e-9;
  /**
   * Distributes a number of intervals among a number of spans.
   *
   * The intervals are shared in proportion to the length of the spans, so the
   * spacing of the intervals stays the same over the whole path. The spans
   * that lose a fraction of an interval share it out, the one with the
   * biggest fraction gets it.
   *
   * @param lengths - the length of every span
   * @param extra - the number of intervals to distribute
   * @returns the number of extra intervals of every span
   */
  const distributeIntervals = (lengths, extra) => {
    const shares = lengths.map(() => 0);
    if (extra <= 0) return shares;
    const total = lengths.reduce((sum, length) => sum + length, 0);
    if (total <= 0) return shares;
    const remainders = [];
    let used = 0;
    for (let i = 0; i < lengths.length; i += 1) {
      const exact = (lengths[i] / total) * extra;
      const whole = Math.floor(exact);
      shares[i] = whole;
      used += whole;
      remainders.push({
        index: i,
        remainder: exact - whole,
      });
    }
    remainders.sort((a, b) => b.remainder - a.remainder || a.index - b.index);
    let left = extra - used;
    for (let i = 0; left > 0 && remainders.length; i = (i + 1) % remainders.length) {
      shares[remainders[i].index] += 1;
      left -= 1;
    }
    return shares;
  };
  /**
   * Builds the lengths of the knots of a resampled path.
   *
   * The source segment boundaries are knots too, so every result span belongs
   * to one source segment. The intervals between the boundaries are shared in
   * proportion to their length, so the spacing of the knots stays the same over
   * the whole path.
   *
   * When the source segments do not fit into the requested intervals, the knots
   * are spread evenly and the shape of the path is approximated by its chords.
   *
   * @param totalLength - the length of the path
   * @param intervals - the number of intervals of the result
   * @param boundaries - the length of every source segment boundary
   * @returns the length of every knot of the result, in path order
   */
  const buildKnots = (totalLength, intervals, boundaries) => {
    const breakpoints = [0];
    for (const boundary of boundaries)
      if (boundary > breakpoints[breakpoints.length - 1] + LENGTH_EPSILON)
        breakpoints.push(boundary);
    breakpoints.push(totalLength);
    const spanCount = breakpoints.length - 1;
    const knots = [];
    if (spanCount > intervals) {
      for (let i = 0; i <= intervals; i += 1) knots.push((totalLength * i) / intervals);
      return knots;
    }
    const lengths = breakpoints.slice(1).map((value, index) => value - breakpoints[index]);
    const shares = distributeIntervals(lengths, intervals - spanCount);
    for (let i = 0; i < spanCount; i += 1) {
      const from = breakpoints[i];
      const to = breakpoints[i + 1];
      const count = shares[i] + 1;
      for (let j = 0; j < count; j += 1) knots.push(from + ((to - from) * j) / count);
    }
    knots.push(totalLength);
    return knots;
  };
  /**
   * Finds the index of the segment a distance falls into.
   *
   * The segment is the last one whose accumulated length is below the
   * distance, the same segment the linear walk over the path would have
   * stopped at. A distance at the end of a segment belongs to the segment
   * before it, so the frame at that distance is the frame at the end of the
   * segment.
   *
   * @param measures - the measured segments of the path
   * @param distance - the distance along the path
   * @returns the index of the segment
   */
  const findSegmentIndex = (measures, distance) => {
    let low = 0;
    let high = measures.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (measures[mid].lengthAtSegment < distance) low = mid;
      else high = mid - 1;
    }
    return low;
  };
  /**
   * Returns the direction of the path after a segment.
   *
   * The segments without a direction are skipped, so the direction of the
   * path is the direction of the first segment that has one.
   *
   * @param measures - the measured segments of the path
   * @param index - the index of the segment
   * @returns the direction of the path, or `null` when the path has none
   */
  const findNextDirection = (measures, index) => {
    for (let i = index + 1; i < measures.length; i += 1) {
      const measure = measures[i];
      if (measure.length <= 0) continue;
      const tangent = getSegmentFrame(
        measure.geometry,
        measure.startX,
        measure.startY,
        measure.endX,
        measure.endY,
        0,
        measure.length,
      ).tangent;
      if (tangent.x || tangent.y) return tangent;
    }
    return null;
  };
  /**
   * The share of the length of a path the end of the path can be over.
   *
   * The length of a path is the sum of the lengths of its segments, so the end
   * of the path can be a fraction over the end of its last segment. The point
   * at the end of the path is the end point of the path, not a point a
   * fraction before it.
   */
  const END_EPSILON = 1e-9;
  /**
   * Returns the frame of a path at a given length.
   *
   * @param table - the length table of the path
   * @param distance - the distance along the path
   * @returns the frame of the path at the given length
   */
  const getFrameAt = (table, distance) => {
    const { measures, totalLength } = table;
    const index = findSegmentIndex(measures, distance);
    const measure = measures[index];
    const rawOffset = distance - measure.lengthAtSegment;
    const offset =
      totalLength - distance <= totalLength * END_EPSILON
        ? measure.length
        : Math.min(Math.max(rawOffset, 0), measure.length);
    const frame = getSegmentFrame(
      measure.geometry,
      measure.startX,
      measure.startY,
      measure.endX,
      measure.endY,
      offset,
      measure.length,
    );
    let outgoing = frame.tangent;
    if (offset >= measure.length) {
      const next = findNextDirection(measures, index);
      if (next) outgoing = next;
    }
    return {
      point: frame.point,
      incoming: frame.tangent,
      outgoing,
    };
  };
  /**
   * Returns the control lengths of a fallback curve.
   *
   * @param fromLength - the length of the start of the span
   * @param toLength - the length of the end of the span
   * @param from - the frame at the start of the span
   * @param to - the frame at the end of the span
   * @returns the length of the control point at each end of the span
   */
  const getFallbackCurveControls = (fromLength, toLength, from, to) => {
    const fallback = Math.max(0, toLength - fromLength) / CONTROL_SHARE;
    const hasFromDirection = from.outgoing.x !== 0 || from.outgoing.y !== 0;
    const hasToDirection = to.incoming.x !== 0 || to.incoming.y !== 0;
    return {
      start: hasFromDirection ? fallback : 0,
      end: hasToDirection ? fallback : 0,
    };
  };
  /**
   * Returns the internal boundaries of the measured source segments.
   *
   * @param measures - the measured segments of the path
   * @param totalLength - the length of the path
   * @returns the length of every internal segment boundary
   */
  const getSegmentBoundaries = (measures, totalLength) => {
    const boundaries = [];
    for (const measure of measures) {
      if (measure.geometry[0] === "M" || measure.length <= 0) continue;
      const end = measure.lengthAtSegment + measure.length;
      if (end > LENGTH_EPSILON && end < totalLength - LENGTH_EPSILON) boundaries.push(end);
    }
    return boundaries;
  };
  /**
   * Finds the source curve that holds a distance.
   *
   * @param measures - the measured curve segments of the path
   * @param distance - the distance along the path
   * @returns the index of the curve segment
   */
  const findCurveSegmentIndex = (measures, distance) => {
    let low = 0;
    let high = measures.length - 1;
    let result = 0;
    while (low <= high) {
      const mid = (low + high) >> 1;
      if (measures[mid].lengthAtSegment <= distance) {
        result = mid;
        low = mid + 1;
      } else high = mid - 1;
    }
    return result;
  };
  /**
   * Extracts the exact cubic curve of a source span.
   *
   * @param measures - the measured curve segments of the path
   * @param fromLength - the length of the start of the span
   * @param toLength - the length of the end of the span
   * @returns the exact cubic segment, or `null` when the span crosses a source boundary
   */
  const getExactCurveSegment = (measures, fromLength, toLength) => {
    const measure = measures[findCurveSegmentIndex(measures, fromLength)];
    const segmentStart = measure.lengthAtSegment;
    if (toLength > segmentStart + measure.length + LENGTH_EPSILON) return null;
    const geometry = measure.geometry;
    const coordinates = [
      measure.startX,
      measure.startY,
      geometry[1],
      geometry[2],
      geometry[3],
      geometry[4],
      measure.endX,
      measure.endY,
    ];
    const fromOffset = fromLength - segmentStart;
    const toOffset = toLength - segmentStart;
    const t0 =
      fromOffset <= LENGTH_EPSILON
        ? 0
        : getTAtBezierLength(coordinates, Math.min(fromOffset, measure.length));
    const t1 =
      toOffset >= measure.length - LENGTH_EPSILON
        ? 1
        : getTAtBezierLength(coordinates, Math.max(0, toOffset));
    let span;
    if (t0 <= 0) {
      const [first] = splitCubicSegment(...coordinates, t1);
      span = first;
    } else {
      const [, tail] = splitCubicSegment(...coordinates, t0);
      const ratio = Math.max(0, Math.min(1, (t1 - t0) / (1 - t0)));
      const [first] = splitCubicSegment(...tail, ratio);
      span = first;
    }
    return ["C", span[2], span[3], span[4], span[5], span[6], span[7]];
  };
  /**
   * Resamples a measured path to a given number of points, spread evenly by
   * length.
   *
   * The path is measured along its length and the points of the result are
   * spread evenly over it, so the distance between two points of the result
   * is the same over the whole path. The source segment boundaries are points
   * of the result too, so the shape of the path keeps its vertices.
   *
   * The result is a polyline, or a path of cubic Bezier segments when the
   * curve mode is used. Every cubic of the result is the exact piece of the
   * source curve between two knots.
   *
   * @param table - the length table of the path
   * @param count - the number of points of the result
   * @param mode - the type of the segments of the result
   * @returns the resampled path
   */
  const resampleFromTable = (table, count, mode) => {
    const { measures, totalLength } = table;
    if (!measures.length) return [];
    const intervals = Math.max(1, Math.floor(count)) - 1;
    if (totalLength <= 0) return [["M", measures[0].endX, measures[0].endY]];
    if (intervals <= 0) return [["M", table.startX, table.startY]];
    const boundaries = getSegmentBoundaries(measures, totalLength);
    const knots = buildKnots(totalLength, intervals, boundaries);
    const frames = knots.map((knot) => getFrameAt(table, knot));
    const curveMeasures =
      mode === "curve"
        ? measures.filter(
            (measure) => measure.geometry[0] === "C" && measure.length > LENGTH_EPSILON,
          )
        : [];
    const start = frames[0].point;
    const result = [["M", start.x, start.y]];
    for (let i = 1; i < knots.length; i += 1) {
      const from = frames[i - 1];
      const to = frames[i];
      if (mode === "curve") {
        const exact = getExactCurveSegment(curveMeasures, knots[i - 1], knots[i]);
        if (exact) {
          result.push(exact);
          continue;
        }
        const controls = getFallbackCurveControls(knots[i - 1], knots[i], from, to);
        const c1x = from.point.x + from.outgoing.x * controls.start;
        const c1y = from.point.y + from.outgoing.y * controls.start;
        const c2x = to.point.x - to.incoming.x * controls.end;
        const c2y = to.point.y - to.incoming.y * controls.end;
        result.push(["C", c1x, c1y, c2x, c2y, to.point.x, to.point.y]);
      } else result.push(["L", to.point.x, to.point.y]);
    }
    return mode === "curve" ? result : result;
  };
  /**
   * Resamples a normalized sub-path to a given number of points, spread evenly
   * by length.
   *
   * @param path - the normalized sub-path to resample
   * @param count - the number of points of the result
   * @param mode - the type of the segments of the result
   * @returns the resampled path
   */
  const resampleNormalizedPath = (path, count, mode) => {
    const source = mode === "curve" ? pathToCurve$1(path) : path;
    return resampleFromTable(buildPathLengthTable(source), count, mode);
  };
  /**
   * Resamples a path to a given number of points, spread evenly by length.
   *
   * The path is measured along its length and the points of the result are
   * spread evenly over it, so the distance between two points of the result
   * is the same over the whole path. The source segment boundaries are points
   * of the result too, so the shape of the path keeps its vertices.
   *
   * Every sub-path of the path is resampled on its own, so the sub-paths of
   * the result are the sub-paths of the source: a path with several sub-paths
   * keeps its shape, the points of a sub-path are not shared with the others.
   *
   * The result is a polyline, or a path of cubic Bezier segments when the
   * curve mode is used. Every cubic of the result is the exact piece of the
   * source curve between two knots.
   *
   * @param pathInput - the target path string or PathArray
   * @param count - the number of points of every sub-path of the result
   * @param mode - the type of the segments of the result
   * @returns the resampled path
   *
   * @example
   * ```ts
   * resamplePath("M0 0L100 0L100 100", 3)
   * // => [['M', 0, 0], ['L', 100, 0], ['L', 100, 100]]
   * ```
   */
  const resamplePath = (pathInput, count, mode = "line") => {
    const path = normalizePath$1(pathInput);
    const result = [];
    for (const subPath of splitSubPaths(path))
      result.push(...resampleNormalizedPath(subPath, count, mode));
    return result;
  };
  const equalizeSegmentsDefaults = {
    mode: "auto",
    strategy: "segment",
    align: true,
    sampleSize: 10,
    roundValues: 4,
    reverse: true,
    target: void 0,
  };
  /**
   * Returns the start and the end point of a path.
   *
   * A closed path ends at the start of its sub-path, so the end point of a
   * path that ends with a close command is the start of the sub-path it
   * belongs to.
   *
   * @param path - the path to read
   * @returns the start and the end point of the path
   */
  const getPathEnds = (path) => {
    const first = path[0];
    const start = {
      x: first[1],
      y: first[2],
    };
    let subStart = start;
    let end = start;
    for (const segment of path) {
      const command = segment[0];
      if (command === "M") {
        subStart = {
          x: segment[1],
          y: segment[2],
        };
        end = subStart;
      } else if (command === "Z") end = subStart;
      else
        end = {
          x: segment[segment.length - 2],
          y: segment[segment.length - 1],
        };
    }
    return {
      start,
      end,
    };
  };
  /**
   * Returns the distance between two points.
   *
   * @param a - the first point
   * @param b - the second point
   * @returns the distance between the points
   */
  const getDistance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  /**
   * Returns the number of points the arc length strategy uses.
   *
   * The number of points of the result is the number of the segments of the
   * bigger path, so every source segment can have its own span in the result.
   *
   * @param table1 - the length table of the first path
   * @param table2 - the length table of the second path
   * @param target - the requested number of points
   * @returns the number of points of the result
   */
  const getArcLengthCount = (table1, table2, target) => {
    if (typeof target === "number") return Math.max(2, Math.floor(target));
    return Math.max(table1.measures.length, table2.measures.length, 2);
  };
  /**
   * Equalizes two paths for morphing (single subpath only).
   *
   * @see https://minus-ze.ro/posts/morphing-arbitrary-paths-in-svg/
   * @param path1 - First path string or PathArray
   * @param path2 - Second path string or PathArray
   * @param initialCfg - Equalization options
   * @returns Tuple of two equalized MorphPathArrays
   *
   * @example
   * ```ts
   * const [eq1, eq2] = equalizeSegments('M0 0L100 0L50 100Z', 'M0 0L100 0L100 100L0 100Z')
   * // eq1.length === eq2.length
   * ```
   */
  const equalizeSegments = (path1, path2, initialCfg = {}) => {
    const {
      align,
      close,
      mode,
      reverse,
      roundValues,
      strategy,
      target: initialTarget,
    } = {
      ...equalizeSegmentsDefaults,
      ...initialCfg,
    };
    const normalized1 = normalizePath$1(path1);
    const normalized2 = normalizePath$1(path2);
    const shouldClose =
      close !== null && close !== void 0
        ? close
        : isClosedPath(normalized1) || isClosedPath(normalized2);
    let p1 = fixPath(normalized1);
    let p2 = fixPath(normalized2);
    const bothPoly =
      (isPolygonArray(p1) || isPolylineArray(p1)) && (isPolygonArray(p2) || isPolylineArray(p2));
    const area1 = polygonArea(samplePolygon(p1));
    const area2 = polygonArea(samplePolygon(p2));
    if (reverse !== false && Math.sign(area1) !== Math.sign(area2)) {
      if (reverse === "auto") {
        const ends1 = getPathEnds(p1);
        const ends2 = getPathEnds(p2);
        if (getDistance(ends1.end, ends2.start) < getDistance(ends1.start, ends2.end))
          p1 = reversePath(p1);
        else p2 = reversePath(p2);
      } else p2 = reversePath(p2);
    }
    if (strategy === "arcLength") {
      const resampleMode =
        mode === "curve" ? "curve" : mode === "line" ? "line" : bothPoly ? "line" : "curve";
      const source1 = resampleMode === "curve" ? pathToCurve$1(p1) : p1;
      const source2 = resampleMode === "curve" ? pathToCurve$1(p2) : p2;
      const table1 = buildPathLengthTable(source1);
      const table2 = buildPathLengthTable(source2);
      const count = getArcLengthCount(table1, table2, initialTarget);
      let equalP1 = resampleFromTable(table1, count, resampleMode);
      let equalP2 = resampleFromTable(table2, count, resampleMode);
      if (align !== false) equalP2 = getRotatedPath(equalP2, equalP1);
      if (typeof roundValues === "number" && roundValues !== 4) {
        equalP1 = roundPath$1(equalP1, roundValues);
        equalP2 = roundPath$1(equalP2, roundValues);
      }
      if (shouldClose) {
        equalP1.push(["Z"]);
        equalP2.push(["Z"]);
      }
      return [equalP1, equalP2];
    }
    let bothPolyline = bothPoly;
    if (bothPolyline && mode !== "curve") {
      p1 = pathToPolyline(p1);
      p2 = pathToPolyline(p2);
    } else {
      bothPolyline = false;
      p1 = pathToCurve$1(p1);
      p2 = pathToCurve$1(p2);
    }
    const segCount1 = p1.length;
    const segCount2 = p2.length;
    const minTarget = Math.max(segCount1, segCount2);
    let target = minTarget;
    if (typeof initialTarget !== "number") {
      const avgLen = (getTotalLength$1(p1) + getTotalLength$1(p2)) / 2;
      const avgSegLen = avgLen / Math.max(segCount1, segCount2);
      const idealSegCount = Math.max(minTarget, Math.round(avgLen / Math.max(avgSegLen, 1)));
      target = Math.min(idealSegCount, Math.max(segCount1, segCount2) * 3);
    } else if (initialTarget >= minTarget) target = initialTarget;
    else
      console.warn(
        'equalizeSegments "target" option: ' + initialTarget + ", expected >= " + minTarget,
      );
    let equalP1 = p1;
    let equalP2 = p2;
    if (bothPolyline) {
      equalP1 = splitLinePathToCount(p1, target);
      equalP2 = splitLinePathToCount(p2, target);
    } else {
      equalP1 = splitCurvePathToCount(p1, target);
      equalP2 = splitCurvePathToCount(p2, target);
    }
    if (align !== false) equalP2 = getRotatedPath(equalP2, equalP1);
    if (typeof roundValues === "number" && roundValues !== 4) {
      equalP1 = roundPath$1(equalP1, roundValues);
      equalP2 = roundPath$1(equalP2, roundValues);
    }
    if (shouldClose) {
      equalP1.push(["Z"]);
      equalP2.push(["Z"]);
    }
    return [equalP1, equalP2];
  };
  /**
   * Checks if a point is inside a bounding box.
   *
   * @param bbox - The bounding box as [minX, minY, maxX, maxY]
   * @param point - The point as [x, y]
   * @returns True if the point is inside or on the edge of the bounding box
   */
  const isPointInsideBBox = (bbox, [x, y]) => {
    const [minX, minY, maxX, maxY] = bbox;
    return x >= minX && x <= maxX && y >= minY && y <= maxY;
  };
  /**
   * Checks if two bounding boxes intersect.
   *
   * @param a - First bounding box as [minX, minY, maxX, maxY]
   * @param b - Second bounding box as [minX, minY, maxX, maxY]
   * @returns True if the bounding boxes overlap
   */
  const boundingBoxIntersect = (a, b) => {
    const [ax1, ay1, ax2, ay2] = a;
    const [bx1, by1, bx2, by2] = b;
    return (
      isPointInsideBBox(b, [ax1, ay1]) ||
      isPointInsideBBox(b, [ax2, ay1]) ||
      isPointInsideBBox(b, [ax1, ay2]) ||
      isPointInsideBBox(b, [ax2, ay2]) ||
      isPointInsideBBox(a, [bx1, by1]) ||
      isPointInsideBBox(a, [bx2, by1]) ||
      isPointInsideBBox(a, [bx1, by2]) ||
      isPointInsideBBox(a, [bx2, by2]) ||
      (((ax1 < bx2 && ax1 > bx1) || (bx1 < ax2 && bx1 > ax1)) &&
        ((ay1 < by2 && ay1 > by1) || (by1 < ay2 && by1 > ay1)))
    );
  };
  /**
   * Create a degenerate `PathArray` at a given coordinate
   * to serve as a pair for another `PathArray`.
   * @param param0 An [x, y] tuple for the coordinate
   * @returns A new degenerate `PathArray`
   */
  const createPlaceholder = ([atx, aty]) => {
    const r = 0.001;
    return [
      ["M", atx, aty],
      ["L", atx + r, aty],
      ["L", atx + r, aty + r],
      ["L", atx, aty + r],
      ["L", atx, aty],
      ["Z"],
    ];
  };
  function getBestMatch(target, candidates) {
    const targetBBox = target.bbox;
    const potentialCandidates = [];
    for (let i = 0; i < candidates.length; i++) {
      const { bbox, size } = candidates[i];
      const dx = targetBBox.cx - bbox.cx;
      const dy = targetBBox.cy - bbox.cy;
      const centeredDistance = Math.sqrt(dx * dx + dy * dy);
      const sizeDifference = Math.abs(target.size - size) / Math.max(target.size, size, 1e-6);
      const hasOverlap =
        isPointInsideBBox(
          [targetBBox.x, targetBBox.y, targetBBox.x2, targetBBox.y2],
          [bbox.cx, bbox.cy],
        ) || isPointInsideBBox([bbox.x, bbox.y, bbox.x2, bbox.y2], [targetBBox.cx, targetBBox.cy]);
      const boxIntersect = boundingBoxIntersect(
        [targetBBox.x, targetBBox.y, targetBBox.x2, targetBBox.y2],
        [bbox.x, bbox.y, bbox.x2, bbox.y2],
      );
      potentialCandidates.push({
        index: i,
        hasOverlap,
        boxIntersect,
        sizeDifference,
        centeredDistance,
      });
    }
    const overlaping = potentialCandidates.filter((c) => c.hasOverlap && c.boxIntersect);
    if (overlaping.length > 0) {
      let best = overlaping[0];
      for (let i = 1; i < overlaping.length; i++)
        if (overlaping[i].centeredDistance < best.centeredDistance) best = overlaping[i];
      return candidates.splice(best.index, 1)[0];
    }
    return null;
  }
  /**
   * Matches path features by proximity and size similarity.
   *
   * @param fromPaths - Source path features to match from
   * @param toPaths - Target path features to match to
   * @returns the matched pairs and the unmatched features
   */
  function matchPathFeatures(fromPaths, toPaths) {
    const from = [...fromPaths].sort((a, b) => b.size - a.size);
    const to = [...toPaths].sort((a, b) => b.size - a.size);
    const pairs = [];
    const unmatchedFrom = [];
    while (from.length > 0) {
      const fromPath = from.shift();
      const bestTo = getBestMatch(fromPath, to);
      if (bestTo) pairs.push([fromPath, bestTo]);
      else unmatchedFrom.push(fromPath);
    }
    return {
      pairs,
      unmatchedFrom,
      unmatchedTo: to,
    };
  }
  /**
   * Classifies paths into outer (containing) and inner (hole) paths.
   *
   * A path is an inner path when it is contained by another path of the
   * same set. The winding of a contour is not used for the classification:
   * the shoelace sign only tells the direction of the contour, and in the
   * SVG coordinate system (y pointing down) the usual outer contour has a
   * *negative* signed area.
   *
   * @param paths - Array of normalized path arrays to classify
   * @returns Object with `outers` (containing shapes) and `inners` (holes)
   */
  const classifyPaths = (paths) => {
    const features = paths.map((path) => {
      const signedArea = polygonArea(samplePolygon(path));
      const bbox = getPathBBox(path);
      return {
        isPoly: isPolygonArray(path) || isPolylineArray(path),
        size: bbox.width * bbox.height,
        path,
        signedArea,
        area: Math.abs(signedArea),
        bbox,
      };
    });
    const outers = [];
    const inners = [];
    for (const feature of features)
      if (
        features.some(
          (other) =>
            other !== feature &&
            other.area > feature.area &&
            isPointInsideBBox(
              [other.bbox.x, other.bbox.y, other.bbox.x2, other.bbox.y2],
              [feature.bbox.cx, feature.bbox.cy],
            ),
        )
      )
        inners.push(feature);
      else outers.push(feature);
    return {
      outers,
      inners,
    };
  };
  const equalizePathsDefaults = {
    mode: "auto",
    strategy: "segment",
    align: true,
    roundValues: 4,
    sampleSize: 10,
  };
  const getPrimaryOuter = (outers) => {
    let primary;
    for (const outer of outers) if (!primary || outer.size > primary.size) primary = outer;
    return primary;
  };
  const getOuterDirection = (outers) => {
    const primary = getPrimaryOuter(outers);
    if (!primary) return 0;
    return Math.sign(getPathArea(primary.path));
  };
  /**
   * Equalizes two paths for morphing (single/multi subpath).
   *
   * Multi-subpath paths are reversed as whole paths, so an outer contour keeps
   * its relationship with its holes. Outer contours only match outer contours
   * and holes only match holes: an unmatched contour collapses at its own
   * centroid instead of taking the opposite fill role.
   *
   * @see https://minus-ze.ro/posts/morphing-arbitrary-paths-in-svg/
   * @param pathInput1 - First path string or PathArray
   * @param pathInput2 - Second path string or PathArray
   * @param initialCfg - Configuration options for equalization
   * @returns Tuple of two equalized PathArrays
   *
   * @example
   * ```ts
   * const [eq1, eq2] = equalizePaths('M0 0L100 0L50 100Z', 'M0 0L100 0L100 100L0 100Z')
   * // eq1.length === eq2.length — ready for morphing
   * ```
   */
  const equalizePaths = (pathInput1, pathInput2, initialCfg = {}) => {
    const cfg = {
      ...equalizePathsDefaults,
      ...initialCfg,
    };
    const p1 = normalizePath$1(pathInput1);
    const p2 = normalizePath$1(pathInput2);
    const multi1 = isMultiPath(p1);
    const multi2 = isMultiPath(p2);
    if (!multi1 && !multi2) return equalizeSegments(p1, p2, cfg);
    let path1 = p1;
    let path2 = p2;
    let multiPath1 = splitPath$1(path1);
    let multiPath2 = splitPath$1(path2);
    let classified1 = classifyPaths(multiPath1);
    let classified2 = classifyPaths(multiPath2);
    if (cfg.reverse === void 0) {
      const globalArea1 = polygonArea(samplePolygon(p1));
      const globalArea2 = polygonArea(samplePolygon(p2));
      if (Math.sign(globalArea1) < 0) path1 = reversePath(path1);
      if (Math.sign(globalArea2) < 0) path2 = reversePath(path2);
    } else if (cfg.reverse === true || cfg.reverse === "auto") {
      const direction1 = getOuterDirection(classified1.outers);
      const direction2 = getOuterDirection(classified2.outers);
      if (direction1 && direction2 && direction1 !== direction2) {
        let reverseFirst = false;
        if (cfg.reverse === "auto") {
          const outer1 = getPrimaryOuter(classified1.outers);
          const outer2 = getPrimaryOuter(classified2.outers);
          const ends1 = getPathEnds(outer1.path);
          const ends2 = getPathEnds(outer2.path);
          reverseFirst = getDistance(ends1.end, ends2.start) < getDistance(ends1.start, ends2.end);
        }
        if (reverseFirst) path1 = reversePath(path1);
        else path2 = reversePath(path2);
      }
    }
    if (path1 !== p1 || path2 !== p2) {
      multiPath1 = splitPath$1(path1);
      multiPath2 = splitPath$1(path2);
      classified1 = classifyPaths(multiPath1);
      classified2 = classifyPaths(multiPath2);
    }
    const outerMatches = matchPathFeatures(classified1.outers, classified2.outers);
    const innerMatches = matchPathFeatures(classified1.inners, classified2.inners);
    const contourPairs = [...outerMatches.pairs, ...innerMatches.pairs].map(([from, to]) => [
      from.path,
      to.path,
    ]);
    for (const feature of [...outerMatches.unmatchedFrom, ...innerMatches.unmatchedFrom]) {
      const centroid = [feature.bbox.cx, feature.bbox.cy];
      contourPairs.push([feature.path, createPlaceholder(centroid)]);
    }
    for (const feature of [...outerMatches.unmatchedTo, ...innerMatches.unmatchedTo]) {
      const centroid = [feature.bbox.cx, feature.bbox.cy];
      contourPairs.push([createPlaceholder(centroid), feature.path]);
    }
    const equalizedPairs = [];
    for (const [from, to] of contourPairs) {
      const [eqFrom, eqTo] = equalizeSegments(from, to, {
        ...cfg,
        reverse: false,
      });
      equalizedPairs.push([eqFrom, eqTo]);
    }
    return [equalizedPairs.map((p) => p[0]).flat(), equalizedPairs.map((p) => p[1]).flat()];
  };
  const equalizeDefaults = {
    points: "auto",
    strategy: "segment",
    align: true,
    reverse: "auto",
    mode: "auto",
    roundValues: 4,
  };
  /**
   * Equalizes two paths for morphing.
   *
   * The two paths are brought to the same shape, so they can be morphed into
   * each other: they hold the same number of segments of the same type, their
   * winding is the same and their points are aligned.
   *
   * A path with a single sub-path is equalized on its own, a path with more
   * sub-paths is split into sub-paths, the sub-paths are matched by their
   * shape and every pair is equalized on its own. Multi-subpath paths are
   * reversed as whole paths, so an outer contour keeps its relationship with
   * its holes. Outer contours only match outer contours and holes only match
   * holes: an unmatched contour collapses at its own centroid instead of
   * taking the opposite fill role.
   *
   * The `strategy` option decides how the points of the paths are placed:
   * - `segment` splits the segments of the paths, so the points of the result
   *   are the points of the paths;
   * - `arcLength` distributes the points of the result along the length of
   *   the paths. The source segment boundaries and corners are points of the
   *   result too when the requested count allows it, so the shape of the paths
   *   keeps its vertices.
   *
   * The `points` option is the number of points of the result. The automatic
   * mode uses the number of points of the bigger path.
   *
   * The `reverse` option decides what happens when the two paths draw in
   * opposite directions: `true` reverses the second path, `false` leaves the
   * paths as they are and `auto` reverses the path that leaves the two paths
   * closest to each other.
   *
   * @see https://minus-ze.ro/posts/morphing-arbitrary-paths-in-svg/
   *
   * @param pathInput1 - First path string or PathArray
   * @param pathInput2 - Second path string or PathArray
   * @param initialCfg - Configuration options for equalization
   * @returns Tuple of two equalized PathArrays
   *
   * @example
   * ```ts
   * const [eq1, eq2] = equalize('M0 0L100 0L50 100Z', 'M0 0L100 0L100 100L0 100Z')
   * // eq1.length === eq2.length — ready for morphing
   * ```
   */
  const equalize = (pathInput1, pathInput2, initialCfg = {}) => {
    const { align, close, mode, points, reverse, roundValues, strategy } = {
      ...equalizeDefaults,
      ...initialCfg,
    };
    if (typeof points === "number" && (!Number.isFinite(points) || points < 2))
      throw new TypeError(`${error}: points must be a number greater than 1`);
    const p1 = normalizePath$1(pathInput1);
    const p2 = normalizePath$1(pathInput2);
    if (isMultiPath(p1) || isMultiPath(p2))
      return equalizePaths(p1, p2, {
        align,
        close,
        mode,
        reverse,
        roundValues,
        strategy,
        target: typeof points === "number" ? points : void 0,
      });
    return equalizeSegments(p1, p2, {
      align,
      close,
      mode,
      reverse,
      roundValues,
      strategy,
      target: typeof points === "number" ? points : void 0,
    });
  };
  const intersect = (x1, y1, x2, y2, x3, y3, x4, y4) => {
    if (
      Math.max(x1, x2) < Math.min(x3, x4) ||
      Math.min(x1, x2) > Math.max(x3, x4) ||
      Math.max(y1, y2) < Math.min(y3, y4) ||
      Math.min(y1, y2) > Math.max(y3, y4)
    )
      return;
    const nx = (x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4),
      ny = (x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4),
      denominator = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (!denominator) return;
    const px = nx / denominator,
      py = ny / denominator,
      px2 = roundTo(px, 2),
      py2 = roundTo(py, 2);
    if (
      px2 < roundTo(Math.min(x1, x2), 2) ||
      px2 > roundTo(Math.max(x1, x2), 2) ||
      px2 < roundTo(Math.min(x3, x4), 2) ||
      px2 > roundTo(Math.max(x3, x4), 2) ||
      py2 < roundTo(Math.min(y1, y2), 2) ||
      py2 > roundTo(Math.max(y1, y2), 2) ||
      py2 < roundTo(Math.min(y3, y4), 2) ||
      py2 > roundTo(Math.max(y3, y4), 2)
    )
      return;
    return {
      x: px,
      y: py,
    };
  };
  /**
   * Returns the intersection point(s) of two cubic Bezier curves.
   *
   * @param bez1 the coordinates of the first cubic Bezier segment
   * @param bez2 the coordinates of the second cubic Bezier segment
   * @param config optional intersection options
   * @returns the intersection points, or `undefined` if the curves do not intersect
   */
  const interHelper = (bez1, bez2, config) => {
    const bbox1 = getCubicBBox(...bez1);
    const bbox2 = getCubicBBox(...bez2);
    const { justCount, epsilon } = Object.assign(
      {
        justCount: true,
        epsilon: DISTANCE_EPSILON,
      },
      config,
    );
    if (!boundingBoxIntersect(bbox1, bbox2)) return justCount ? 0 : [];
    const l1 = getCubicLength(...bez1),
      l2 = getCubicLength(...bez2),
      n1 = Math.max((l1 / 5) >> 0, 1),
      n2 = Math.max((l2 / 5) >> 0, 1),
      points1 = [],
      points2 = [],
      xy = {};
    let res = justCount ? 0 : [];
    for (let i = 0; i < n1 + 1; i++) {
      const p = getPointAtCubicLength(...bez1, (i / n1) * l1);
      points1.push({
        x: p.x,
        y: p.y,
        t: i / n1,
      });
    }
    for (let i = 0; i < n2 + 1; i++) {
      const p = getPointAtCubicLength(...bez2, (i / n2) * l2);
      points2.push({
        x: p.x,
        y: p.y,
        t: i / n2,
      });
    }
    for (let i = 0; i < n1; i++)
      for (let j = 0; j < n2; j++) {
        const maxLimit = 1 + epsilon,
          di = points1[i],
          di1 = points1[i + 1],
          dj = points2[j],
          dj1 = points2[j + 1],
          ci = Math.abs(di1.x - di.x) < 0.001 ? "y" : "x",
          cj = Math.abs(dj1.x - dj.x) < 0.001 ? "y" : "x",
          is = intersect(di.x, di.y, di1.x, di1.y, dj.x, dj.y, dj1.x, dj1.y);
        if (is) {
          if (xy[is.x.toFixed(4)] == is.y.toFixed(4)) continue;
          xy[is.x.toFixed(4)] = is.y.toFixed(4);
          const t1 = di.t + Math.abs((is[ci] - di[ci]) / (di1[ci] - di[ci])) * (di1.t - di.t),
            t2 = dj.t + Math.abs((is[cj] - dj[cj]) / (dj1[cj] - dj[cj])) * (dj1.t - dj.t);
          if (t1 >= 0 && t1 <= maxLimit && t2 >= 0 && t2 <= maxLimit) {
            if (justCount) res++;
            else
              res.push({
                x: is.x,
                y: is.y,
                t1: Math.min(t1, 1),
                t2: Math.min(t2, 1),
              });
          }
        }
      }
    return res;
  };
  /**
   * Finds intersection points between two paths.
   *
   * @param pathInput1 - First path string or PathArray
   * @param pathInput2 - Second path string or PathArray
   * @param justCount - If true, returns the count of intersections; if false, returns the intersection points
   * @returns The number of intersections (when justCount is true) or an array of IntersectionPoint objects
   *
   * @example
   * ```ts
   * pathsIntersection('M0 50C0 0,100 0,100 50', 'M50 0C100 0,100 100,50 100', true)
   * // => 1
   * pathsIntersection('M0 50C0 0,100 0,100 50', 'M50 0C100 0,100 100,50 100', false)
   * // => [{ x: 80.4136, y: 19.5864, t1: 0.7262, t2: 0.2738 }]
   * ```
   */
  const pathsIntersection = (pathInput1, pathInput2, justCount = true) => {
    const path1 = pathToCurve$1(pathInput1);
    const path2 = pathToCurve$1(pathInput2);
    let x1 = 0,
      y1 = 0,
      x2 = 0,
      y2 = 0,
      x1m = 0,
      y1m = 0,
      x2m = 0,
      y2m = 0,
      bez1 = [x1, y1, x1, y1, x1m, y1m, x1m, y1m],
      bez2 = [x2, y2, x2, y2, x2m, y2m, x2m, y2m],
      countResult = 0;
    const pointsResult = [];
    const pathLen1 = path1.length;
    const pathLen2 = path2.length;
    for (let i = 0; i < pathLen1; i++) {
      const seg1 = path1[i];
      if (seg1[0] == "M") {
        x1 = seg1[1];
        y1 = seg1[2];
        x1m = x1;
        y1m = y1;
      } else {
        if (seg1[0] == "C") {
          bez1 = [x1, y1, seg1[1], seg1[2], seg1[3], seg1[4], seg1[5], seg1[6]];
          x1 = bez1[6];
          y1 = bez1[7];
        } else {
          bez1 = [x1, y1, x1, y1, x1m, y1m, x1m, y1m];
          x1 = x1m;
          y1 = y1m;
        }
        for (let j = 0; j < pathLen2; j++) {
          const seg2 = path2[j];
          if (seg2[0] == "M") {
            x2 = seg2[1];
            y2 = seg2[2];
            x2m = x2;
            y2m = y2;
          } else if (seg2[0] == "C") {
            bez2 = [x2, y2, seg2[1], seg2[2], seg2[3], seg2[4], seg2[5], seg2[6]];
            x2 = bez2[6];
            y2 = bez2[7];
          }
          const intr = interHelper(bez1, bez2, { justCount });
          if (justCount) countResult += intr;
          else pointsResult.push(...intr);
        }
      }
    }
    return justCount ? countResult : pointsResult;
  };
  /**
   * Returns the segments of the first sub-path of a path.
   *
   * @param segments - The source path segments
   * @returns The segments of the first sub-path
   */
  const getFirstSubPath = (segments) => {
    let end = segments.length;
    for (let i = 1; i < segments.length; i++)
      if (segments[i][0].toUpperCase() === "M") {
        end = i;
        break;
      }
    return segments.slice(0, end);
  };
  var src_default =
    ((_Class = class SVGPathCommander {
      /**
       * @constructor
       * @param pathValue the path string
       * @param config instance options
       */
      constructor(pathValue, config) {
        const instanceOptions = config || {};
        const undefPath = typeof pathValue === "undefined";
        if (undefPath || !pathValue.length)
          throw TypeError(`${error}: "pathValue" is ${undefPath ? "undefined" : "empty"}`);
        this.segments = parsePathString(pathValue);
        const { round: roundOption, origin: originOption } = instanceOptions;
        let round;
        if (Number.isInteger(roundOption) || roundOption === "off") round = roundOption;
        else round = defaultOptions.round;
        let origin = defaultOptions.origin;
        if (Array.isArray(originOption) && originOption.length >= 2) {
          const [originX, originY, originZ] = originOption.map(Number);
          origin = [
            !Number.isNaN(originX) ? originX : 0,
            !Number.isNaN(originY) ? originY : 0,
            !Number.isNaN(originZ) ? originZ : 0,
          ];
        }
        this.round = round;
        this.origin = origin;
        return this;
      }
      /**
       * Returns the path bounding box, equivalent to native `path.getBBox()`.
       *
       * @public
       * @returns the pathBBox
       */
      get bbox() {
        return getPathBBox(this.segments);
      }
      /**
       * Returns the total path length, equivalent to native `path.getTotalLength()`.
       *
       * @public
       * @returns the path total length
       */
      get length() {
        return getTotalLength$1(this.segments);
      }
      /**
       * Returns the path bounding box, equivalent to native `path.getBBox()`.
       *
       * @public
       * @returns the pathBBox
       */
      getBBox() {
        return this.bbox;
      }
      /**
       * Returns the total path length, equivalent to native `path.getTotalLength()`.
       *
       * @public
       * @returns the path total length
       */
      getTotalLength() {
        return this.length;
      }
      /**
       * Returns an `{x,y}` point in the path stroke at a given length,
       * equivalent to the native `path.getPointAtLength()`.
       *
       * @public
       * @param length the length
       * @returns the requested point
       */
      getPointAtLength(length) {
        return getPointAtLength$1(this.segments, length);
      }
      /**
       * Returns the properties of the path at a given length: the segment, the
       * point at that length, the unit tangent vector, the unit normal vector
       * and the angle of the tangent in degrees.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0').getPropertiesAtLength(50)
       * // => { segment: ['L', 100, 0], index: 1, length: 100, lengthAtSegment: 0,
       * //      point: { x: 50, y: 0 }, tangent: { x: 1, y: 0 },
       * //      normal: { x: 0, y: 1 }, angle: 0 }
       * ```
       *
       * @public
       * @param length the length
       * @returns the requested properties
       */
      getPropertiesAtLength(length) {
        return getPropertiesAtLength(this.segments, length);
      }
      /**
       * Checks if a given point is inside the path.
       *
       * The path is flattened into polygons and the point is tested against them
       * with the fill rule of the path: the `nonzero` rule counts the windings
       * of the polygons around the point, the `evenodd` rule counts the
       * crossings of the polygons with a ray from the point. A point on the
       * boundary of the shape is inside of it.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0L100 100L0 100Z').isPointInPath({ x: 50, y: 50 })
       * // => true
       * ```
       *
       * @public
       * @param point the given `{x,y}` point
       * @param options the options of the test
       * @returns the query result
       */
      isPointInPath(point, options) {
        return isPointInPath(this.segments, point, options);
      }
      /**
       * Checks if a given point is in the stroke of the path.
       *
       * Without a width the point has to be on the path itself, within the
       * distance epsilon of it. With a width the stroke is the band around the
       * path: the point is in the stroke when it is at most half the width away
       * from the path.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0').isPointInStroke({ x: 50, y: 5 }, { width: 10 })
       * // => true
       * ```
       *
       * @public
       * @param point the given `{x,y}` point
       * @param options the options of the test
       * @returns the query result
       */
      isPointInStroke(point, options) {
        return isPointInStroke(this.segments, point, options);
      }
      /**
       * Convert path to absolute values.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M10 10l80 80').toAbsolute().toString()
       * // => 'M10 10L90 90'
       * ```
       *
       * @returns this for chaining
       * @public
       */
      toAbsolute() {
        const { segments } = this;
        this.segments = pathToAbsolute(segments);
        return this;
      }
      /**
       * Convert path to relative values.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M10 10L90 90').toRelative().toString()
       * // => 'M10 10l80 80'
       * ```
       *
       * @returns this for chaining
       * @public
       */
      toRelative() {
        const { segments } = this;
        this.segments = pathToRelative(segments);
        return this;
      }
      /**
       * Convert path to cubic-bezier values. In addition, un-necessary `Z`
       * segment is removed if previous segment extends to the `M` segment.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M10 50q15 -25 30 0').toCurve().toString()
       * // => 'M10 50C20 33.3333 30 33.3333 40 50'
       * ```
       *
       * @returns this for chaining
       * @public
       */
      toCurve() {
        const { segments } = this;
        this.segments = pathToCurve$1(segments);
        return this;
      }
      /**
       * Reverse the order of the segments and their values.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0L100 100L0 100Z').reverse().toString()
       * // => 'M0 100L100 100L100 0L0 0Z'
       * ```
       *
       * @param onlySubpath - option to reverse all sub-paths except first
       * @returns this for chaining
       * @public
       */
      reverse(onlySubpath) {
        const { segments } = this;
        const split = splitPath$1(segments);
        const subPath = split.length > 1 ? split : false;
        let path = [];
        if (subPath)
          path = [
            onlySubpath ? getFirstSubPath(segments) : reversePath(subPath[0]),
            ...subPath.slice(1).map((x) => reversePath(x)),
          ].flat(1);
        else path = onlySubpath ? segments : reversePath(segments);
        this.segments = path.slice(0);
        return this;
      }
      /**
       * Reverse the sub-path at a given index of the path.
       *
       * The other sub-paths are left untouched.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0ZM0 100L100 100').reverseSubPath(1).toString()
       * // => 'M0 0L100 0ZM100 100L0 100'
       * ```
       *
       * @param index - the zero-based index of the sub-path to reverse
       * @returns this for chaining
       * @public
       */
      reverseSubPath(index) {
        const { segments } = this;
        this.segments = reverseSubPath(segments, index);
        return this;
      }
      /**
       * Join another path to the path of the instance.
       *
       * The result holds two sub-paths and absolute values.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0').join('M0 100L100 100').toString()
       * // => 'M0 0L100 0M0 100L100 100'
       * ```
       *
       * @param path - the path string or `PathArray` to join
       * @returns this for chaining
       * @public
       */
      join(path) {
        const { segments } = this;
        this.segments = joinPath(segments, path);
        return this;
      }
      /**
       * Normalize path in 2 steps:
       * * convert `pathArray`(s) to absolute values
       * * convert shorthand notation to standard notation
       *
       * @example
       * ```ts
       * new SVGPathCommander('M10 90s20 -80 40 -80s20 80 40 80').normalize().toString()
       * // => 'M10 90C10 90 30 10 50 10C70 10 70 90 90 90'
       * ```
       *
       * @returns this for chaining
       * @public
       */
      normalize() {
        const { segments } = this;
        this.segments = normalizePath$1(segments);
        return this;
      }
      /**
       * Optimize `pathArray` values:
       * * convert segments to absolute and/or relative values
       * * select segments with shortest resulted string
       * * round values to the specified `decimals` option value
       *
       * @example
       * ```ts
       * new SVGPathCommander('M10 10L10 10L90 90').optimize().toString()
       * // => 'M10 10v0l80 80'
       * ```
       *
       * @returns this for chaining
       * @public
       */
      optimize() {
        const { segments } = this;
        const round = this.round === "off" ? 2 : this.round;
        this.segments = optimizePath(segments, round);
        return this;
      }
      /**
       * Simplify a path within a geometric tolerance.
       *
       * Straight-line runs are reduced with Douglas-Peucker. Curve runs are
       * fitted with cubic Béziers, while arcs and original curves are preserved
       * whenever fitting would not reduce the segment count.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L10 0L20 0L30 0').simplify(1).toString()
       * // => 'M0 0L30 0'
       * ```
       *
       * @param options - the tolerance of the simplification, or the options
       * @returns this for chaining
       * @public
       */
      simplify(options) {
        const { segments } = this;
        this.segments = simplifyPath(segments, options);
        return this;
      }
      /**
       * Offset the path along its normals.
       *
       * The path is sampled along its length, every sample is shifted along the
       * normal of the path and the result is a path of straight lines. The
       * corners of the path are joined and the ends of an open path are capped.
       *
       * The `side` option is literal: the left side is the left normal of the
       * direction of travel, the same normal `getPropertiesAtLength()` returns.
       * The `both` side is the outline of the stroke, the band between the two
       * sides of the path.
       *
       * The offset is not cleaned up: an offset distance larger than the local
       * radius of curvature of the path produces a self-crossing curve.
       *
       * @example
       * ```ts
       * new SVGPathCommander('M0 0L100 0').offset(10).toString()
       * // => 'M0 10L100 10'
       * ```
       *
       * @param distance - the offset distance
       * @param options - the options of the offset
       * @returns this for chaining
       * @public
       */
      offset(distance, options) {
        const { segments } = this;
        this.segments = offsetPath(segments, distance, options);
        return this;
      }
      /**
       * Transform path using values from an `Object` defined as `transformObject`.
       *
       * @see TransformObject for a quick reference
       *
       * @param source a `transformObject` as described above
       * @returns this for chaining
       * @public
       */
      transform(source) {
        if (
          !source ||
          typeof source !== "object" ||
          (typeof source === "object" &&
            !["translate", "rotate", "skew", "scale"].some((x) => x in source))
        )
          return this;
        const {
          segments,
          origin: [cx, cy, cz],
        } = this;
        const transform = {};
        for (const [k, v] of Object.entries(source))
          if (k === "skew" && Array.isArray(v)) transform[k] = v.map(Number);
          else if (
            (k === "rotate" || k === "translate" || k === "origin" || k === "scale") &&
            Array.isArray(v)
          )
            transform[k] = v.map(Number);
          else if (k !== "origin" && !Number.isNaN(Number(v))) transform[k] = Number(v);
        const { origin } = transform;
        if (Array.isArray(origin) && origin.length >= 2) {
          const [originX, originY, originZ] = origin.map(Number);
          transform.origin = [
            !Number.isNaN(originX) ? originX : cx,
            !Number.isNaN(originY) ? originY : cy,
            originZ !== void 0 && !Number.isNaN(originZ) ? originZ : cz,
          ];
        } else transform.origin = [cx, cy, cz];
        this.segments = transformPath(segments, transform);
        return this;
      }
      /**
       * Rotate path 180deg vertically.
       *
       * @example
       * ```ts
       * const path = new SVGPathCommander('M0 0L100 0L100 100L0 100Z')
       * path.flipX().toString()
       * ```
       *
       * @returns this for chaining
       * @public
       */
      flipX() {
        const { cx, cy } = this.bbox;
        this.transform({
          rotate: [0, 180, 0],
          origin: [cx, cy, 0],
        });
        return this;
      }
      /**
       * Rotate path 180deg horizontally.
       *
       * @example
       * ```ts
       * const path = new SVGPathCommander('M0 0L100 0L100 100L0 100Z')
       * path.flipY().toString()
       * ```
       *
       * @returns this for chaining
       * @public
       */
      flipY() {
        const { cx, cy } = this.bbox;
        this.transform({
          rotate: [180, 0, 0],
          origin: [cx, cy, 0],
        });
        return this;
      }
      /**
       * Export the current path to be used
       * for the `d` (description) attribute.
       *
       * @public
       * @returns the path string
       */
      toString() {
        return pathToString$1(this.segments, this.round);
      }
      /**
       * Remove the instance.
       *
       * @public
       * @returns void
       */
      dispose() {
        Object.keys(this).forEach((key) => delete this[key]);
      }
    }),
    _defineProperty(_Class, "options", defaultOptions),
    _defineProperty(_Class, "CSSMatrix", CSSMatrix),
    _defineProperty(_Class, "arcTools", arcTools),
    _defineProperty(_Class, "bezierTools", bezierTools),
    _defineProperty(_Class, "cubicTools", cubicTools),
    _defineProperty(_Class, "lineTools", lineTools),
    _defineProperty(_Class, "polygonTools", polygonTools$1),
    _defineProperty(_Class, "quadTools", quadTools),
    _defineProperty(_Class, "pathToAbsolute", pathToAbsolute),
    _defineProperty(_Class, "pathToRelative", pathToRelative),
    _defineProperty(_Class, "pathToCurve", pathToCurve$1),
    _defineProperty(_Class, "pathToString", pathToString$1),
    _defineProperty(_Class, "distanceSquareRoot", distanceSquareRoot$1),
    _defineProperty(_Class, "midPoint", midPoint$1),
    _defineProperty(_Class, "rotateVector", rotateVector),
    _defineProperty(_Class, "roundTo", roundTo),
    _defineProperty(_Class, "parsePathString", parsePathString),
    _defineProperty(_Class, "finalizeSegment", finalizeSegment),
    _defineProperty(_Class, "invalidPathValue", invalidPathValue$1),
    _defineProperty(_Class, "isArcCommand", isArcCommand),
    _defineProperty(_Class, "isDigit", isDigit),
    _defineProperty(_Class, "isDigitStart", isDigitStart),
    _defineProperty(_Class, "isMoveCommand", isMoveCommand),
    _defineProperty(_Class, "isPathCommand", isPathCommand),
    _defineProperty(_Class, "isSpace", isSpace),
    _defineProperty(_Class, "paramsCount", paramsCounts),
    _defineProperty(_Class, "paramsParser", paramsParser),
    _defineProperty(_Class, "PathParser", PathParser),
    _defineProperty(_Class, "scanFlag", scanFlag),
    _defineProperty(_Class, "scanParam", scanParam),
    _defineProperty(_Class, "scanSegment", scanSegment),
    _defineProperty(_Class, "skipSpaces", skipSpaces),
    _defineProperty(_Class, "distanceEpsilon", DISTANCE_EPSILON),
    _defineProperty(_Class, "fixPath", fixPath),
    _defineProperty(_Class, "getClosestPoint", getClosestPoint),
    _defineProperty(_Class, "getDrawDirection", getDrawDirection),
    _defineProperty(_Class, "getPathArea", getPathArea),
    _defineProperty(_Class, "getPathBBox", getPathBBox),
    _defineProperty(_Class, "getPointAtLength", getPointAtLength$1),
    _defineProperty(_Class, "getPropertiesAtLength", getPropertiesAtLength),
    _defineProperty(_Class, "getPropertiesAtPoint", getPropertiesAtPoint),
    _defineProperty(_Class, "getSegmentAtLength", getSegmentAtLength),
    _defineProperty(_Class, "getSegmentOfPoint", getSegmentOfPoint),
    _defineProperty(_Class, "getTotalLength", getTotalLength$1),
    _defineProperty(_Class, "isAbsoluteArray", isAbsoluteArray),
    _defineProperty(_Class, "isCurveArray", isCurveArray),
    _defineProperty(_Class, "isPolygonArray", isPolygonArray),
    _defineProperty(_Class, "isNormalizedArray", isNormalizedArray),
    _defineProperty(_Class, "isPathArray", isPathArray),
    _defineProperty(_Class, "isPointInStroke", isPointInStroke),
    _defineProperty(_Class, "isPointInPath", isPointInPath),
    _defineProperty(_Class, "isRelativeArray", isRelativeArray),
    _defineProperty(_Class, "isValidPath", isValidPath),
    _defineProperty(_Class, "samplePolygon", samplePolygon),
    _defineProperty(_Class, "shapeParams", shapeParams),
    _defineProperty(_Class, "shapeToPath", shapeToPath),
    _defineProperty(_Class, "shapeToPathArray", shapeToPathArray),
    _defineProperty(_Class, "absolutizeSegment", absolutizeSegment),
    _defineProperty(_Class, "arcToCubic", arcToCubic),
    _defineProperty(_Class, "getSVGMatrix", getSVGMatrix),
    _defineProperty(_Class, "iterate", iterate),
    _defineProperty(_Class, "lineToCubic", lineToCubic),
    _defineProperty(_Class, "normalizePath", normalizePath$1),
    _defineProperty(_Class, "normalizeSegment", normalizeSegment),
    _defineProperty(_Class, "offsetPath", offsetPath),
    _defineProperty(_Class, "optimizePath", optimizePath),
    _defineProperty(_Class, "projection2d", projection2d),
    _defineProperty(_Class, "quadToCubic", quadToCubic),
    _defineProperty(_Class, "relativizeSegment", relativizeSegment),
    _defineProperty(_Class, "reverseCurve", reverseCurve),
    _defineProperty(_Class, "reversePath", reversePath),
    _defineProperty(_Class, "reverseSubPath", reverseSubPath),
    _defineProperty(_Class, "joinPath", joinPath),
    _defineProperty(_Class, "roundPath", roundPath$1),
    _defineProperty(_Class, "roundSegment", roundSegment),
    _defineProperty(_Class, "segmentToCubic", segmentToCubic),
    _defineProperty(_Class, "shortenSegment", shortenSegment),
    _defineProperty(_Class, "simplifyPath", simplifyPath),
    _defineProperty(_Class, "splitPath", splitPath$1),
    _defineProperty(_Class, "equalizePaths", equalizePaths),
    _defineProperty(_Class, "equalizeSegments", equalizeSegments),
    _defineProperty(_Class, "equalize", equalize),
    _defineProperty(_Class, "resamplePath", resamplePath),
    _defineProperty(_Class, "splitCubicSegment", splitCubicSegment),
    _defineProperty(_Class, "transformPath", transformPath),
    _defineProperty(_Class, "isPointInsideBBox", isPointInsideBBox),
    _defineProperty(_Class, "pathsIntersection", pathsIntersection),
    _defineProperty(_Class, "boundingBoxIntersect", boundingBoxIntersect),
    _defineProperty(_Class, "isMultiPath", isMultiPath),
    _defineProperty(_Class, "isClosedPath", isClosedPath),
    _defineProperty(_Class, "isPolylineArray", isPolylineArray),
    _defineProperty(_Class, "version", version$1),
    _Class);
  // src/interpolation/coords.js
  /**
   * Coordinates Interpolation Function.
   *
   * @param {number[][]} a start coordinates
   * @param {number[][]} b end coordinates
   * @param {string} l amount of coordinates
   * @param {number} v progress
   * @returns {number[][]} the interpolated coordinates
   */
  function coords(a, b, l, v) {
    const points = [];
    for (let i = 0; i < l; i += 1) {
      points[i] = [];
      for (let j = 0; j < 2; j += 1)
        points[i].push((((a[i][j] + (b[i][j] - a[i][j]) * v) * 1e3) >> 0) / 1e3);
    }
    return points;
  }
  // src/components/svgMorphBase.js
  /**
   * Sets the property update function.
   * @param {string} tweenProp the property name
   */
  function onStartSVGMorph(tweenProp) {
    if (!KEC[tweenProp] && this.valuesEnd[tweenProp])
      KEC[tweenProp] = (elem, a, b, v) => {
        const path1 = a.polygon;
        const path2 = b.polygon;
        const len = path2.length;
        elem.setAttribute(
          "d",
          v === 1 ? b.original : `M${coords(path1, path2, len, v).join("L")}Z`,
        );
      };
  }
  // src/components/svgMorph.js
  const {
    distanceSquareRoot,
    getPointAtLength,
    getTotalLength,
    invalidPathValue,
    midPoint,
    normalizePath,
    pathToCurve,
    pathToString,
    polygonTools,
    roundPath,
    splitPath,
  } = src_default;
  /**
   * Returns an existing polygon or false if it's not a polygon.
   * @param {import("svg-path-commander").PathArray} pathArray target `pathArray`
   * @returns {import("../../types/index.d.ts").exactPolygon | false} the resulted polygon
   */
  function exactPolygon(pathArray) {
    const polygon = [];
    const pathlen = pathArray.length;
    let segment = [];
    let pathCommand = "";
    if (!pathArray.length || pathArray[0][0] !== "M") return false;
    for (let i = 0; i < pathlen; i += 1) {
      segment = pathArray[i];
      [pathCommand] = segment;
      if ((pathCommand === "M" && i) || pathCommand === "Z") break;
      else if ("ML".includes(pathCommand)) polygon.push([segment[1], segment[2]]);
      else return false;
    }
    return pathlen ? { polygon } : false;
  }
  /**
   * Returns a new polygon polygon.
   * @param {import("svg-path-commander").PathArray} parsed target `pathArray`
   * @param {number} maxLength the maximum segment length
   * @returns {import("../../types/index.d.ts").exactPolygon} the resulted polygon
   */
  function approximatePolygon(parsed, maxLength) {
    const ringPath = splitPath(parsed)[0];
    const normalPath = normalizePath(ringPath);
    const pathLength = getTotalLength(normalPath);
    const polygon = [];
    let numPoints = 3;
    let point;
    if (maxLength && !Number.isNaN(maxLength) && +maxLength > 0)
      numPoints = Math.max(numPoints, Math.ceil(pathLength / maxLength));
    for (let i = 0; i < numPoints; i += 1) {
      point = getPointAtLength(normalPath, (pathLength * i) / numPoints);
      polygon.push([point.x, point.y]);
    }
    if (polygonTools.polygonArea(polygon) > 0) polygon.reverse();
    return {
      polygon,
      skipBisect: true,
    };
  }
  /**
   * Parses a path string and returns a polygon array.
   * @param {string} str path string
   * @param {number} maxLength maximum amount of points
   * @returns {import("../../types/index.d.ts").exactPolygon} the polygon array we need
   */
  function pathStringToPolygon(str, maxLength) {
    const parsed = normalizePath(str);
    return exactPolygon(parsed) || approximatePolygon(parsed, maxLength);
  }
  /**
   * Rotates a polygon to better match its pair.
   * @param {import("../../types/index.d.ts").polygonMorph} polygon the target polygon
   * @param {import("../../types/index.d.ts").polygonMorph} vs the reference polygon
   */
  function rotatePolygon(polygon, vs) {
    const len = polygon.length;
    let min = 1e400;
    let bestOffset;
    let sumOfSquares = 0;
    let spliced;
    let d;
    let p;
    for (let offset = 0; offset < len; offset += 1) {
      sumOfSquares = 0;
      for (let i = 0; i < vs.length; i += 1) {
        p = vs[i];
        d = distanceSquareRoot(polygon[(offset + i) % len], p);
        sumOfSquares += d * d;
      }
      if (sumOfSquares < min) {
        min = sumOfSquares;
        bestOffset = offset;
      }
    }
    if (bestOffset) {
      spliced = polygon.splice(0, bestOffset);
      polygon.splice(polygon.length, 0, ...spliced);
    }
  }
  /**
   * Sample additional points for a polygon to better match its pair.
   * @param {import("../../types/index.d.ts").polygonObject} polygon the target polygon
   * @param {number} numPoints the amount of points needed
   */
  function addPoints(polygon, numPoints) {
    const desiredLength = polygon.length + numPoints;
    const step = polygonTools.polygonLength(polygon) / numPoints;
    let i = 0;
    let cursor = 0;
    let insertAt = step / 2;
    let a;
    let b;
    let segment;
    while (polygon.length < desiredLength) {
      a = polygon[i];
      b = polygon[(i + 1) % polygon.length];
      segment = distanceSquareRoot(a, b);
      if (insertAt <= cursor + segment) {
        polygon.splice(
          i + 1,
          0,
          segment ? midPoint(a, b, (insertAt - cursor) / segment) : a.slice(0),
        );
        insertAt += step;
      } else {
        cursor += segment;
        i += 1;
      }
    }
  }
  /**
   * Split segments of a polygon until it reaches a certain
   * amount of points.
   * @param {number[][]} polygon the target polygon
   * @param {number} maxSegmentLength the maximum amount of points
   */
  function bisect(polygon, maxSegmentLength = 1e400) {
    let a = [];
    let b = [];
    for (let i = 0; i < polygon.length; i += 1) {
      a = polygon[i];
      b = i === polygon.length - 1 ? polygon[0] : polygon[i + 1];
      while (distanceSquareRoot(a, b) > maxSegmentLength) {
        b = midPoint(a, b, 0.5);
        polygon.splice(i + 1, 0, b);
      }
    }
  }
  /**
   * Checks the validity of a polygon.
   * @param {import("../../types/index.d.ts").polygonMorph} polygon the target polygon
   * @returns {boolean} the result of the check
   */
  function validPolygon(polygon) {
    return (
      Array.isArray(polygon) &&
      polygon.every(
        (point) =>
          Array.isArray(point) &&
          point.length === 2 &&
          !Number.isNaN(point[0]) &&
          !Number.isNaN(point[1]),
      )
    );
  }
  /**
   * Returns a new polygon and its length from string or another `Array`.
   * @param {import("../../types/index.d.ts").polygonMorph | string} input the target polygon
   * @param {number} maxSegmentLength the maximum amount of points
   * @returns {import("../../types/index.d.ts").polygonMorph} normalized polygon
   */
  function getPolygon(input, maxSegmentLength) {
    let skipBisect;
    let polygon;
    if (typeof input === "string") {
      const converted = pathStringToPolygon(input, maxSegmentLength);
      ({ polygon, skipBisect } = converted);
    } else if (!Array.isArray(input)) throw Error(`${invalidPathValue}: ${String(input)}`);
    /** @type {KUTE.polygonMorph} */
    const points = [...polygon];
    if (!validPolygon(points)) throw Error(`${invalidPathValue}: ${String(points)}`);
    if (points.length > 1 && distanceSquareRoot(points[0], points[points.length - 1]) < 1e-9)
      points.pop();
    if (!skipBisect && maxSegmentLength && !Number.isNaN(maxSegmentLength) && +maxSegmentLength > 0)
      bisect(points, maxSegmentLength);
    return points;
  }
  /**
   * Returns two new polygons ready to tween.
   * @param {string} path1 the first path string
   * @param {string} path2 the second path string
   * @param {number} precision the morphPrecision option value
   * @returns {import("../../types/index.d.ts").polygonMorph[]} the two polygons
   */
  function getInterpolationPoints(path1, path2, precision) {
    const morphPrecision = precision || defaultOptions$1.morphPrecision;
    const fromRing = getPolygon(path1, morphPrecision);
    const toRing = getPolygon(path2, morphPrecision);
    const diff = fromRing.length - toRing.length;
    addPoints(fromRing, diff < 0 ? diff * -1 : 0);
    addPoints(toRing, diff > 0 ? diff : 0);
    rotatePolygon(fromRing, toRing);
    return [fromRing, toRing];
  }
  /**
   * Returns the current `d` attribute value.
   * @returns {string} the `d` attribute value
   */
  function getSVGMorph() {
    return this.element.getAttribute("d");
  }
  /**
   * Returns the property tween object.
   * @param {string} _ the property name
   * @param {string | import("../../types/index.d.ts").polygonObject} value the property value
   * @returns {import("../../types/index.d.ts").polygonObject} the property tween object
   */
  function prepareSVGMorph(_, value) {
    const pathObject = {};
    const pathReg = /* @__PURE__ */ new RegExp("\\n", "ig");
    let elem = null;
    if (value instanceof SVGPathElement) elem = value;
    else if (/^\.|^#/.test(value)) elem = selector(value);
    if (typeof value === "object" && value.polygon) return value;
    if (elem && ["path", "glyph"].includes(elem.tagName))
      pathObject.original = elem.getAttribute("d").replace(pathReg, "");
    else if (!elem && typeof value === "string") pathObject.original = value.replace(pathReg, "");
    return pathObject;
  }
  /**
   * Enables the `to()` method by preparing the tween object in advance.
   * @param {string} prop the `path` property name
   */
  function crossCheckSVGMorph(prop) {
    if (this.valuesEnd[prop]) {
      const pathArray1 = this.valuesStart[prop].polygon;
      const pathArray2 = this.valuesEnd[prop].polygon;
      if (!pathArray1 || !pathArray2 || pathArray1.length !== pathArray2.length) {
        const [path1, path2] = getInterpolationPoints(
          this.valuesStart[prop].original,
          this.valuesEnd[prop].original,
          this._morphPrecision
            ? parseInt(this._morphPrecision, 10)
            : defaultOptions$1.morphPrecision,
        );
        this.valuesStart[prop].polygon = path1;
        this.valuesEnd[prop].polygon = path2;
      }
    }
  }
  // src/objects/componentsDefault.js
  const Components = {
    EssentialBoxModel: BoxModelEssential,
    ColorsProperties: colorProperties,
    HTMLAttributes: htmlAttributes,
    OpacityProperty,
    TextWriteProp: TextWrite,
    TransformFunctions,
    SVGDraw: SvgDrawProperty,
    SVGMorph: {
      component: "svgMorph",
      property: "path",
      defaultValue: [],
      Interpolate: coords,
      defaultOptions: { morphPrecision: 10 },
      functions: {
        prepareStart: getSVGMorph,
        prepareProperty: prepareSVGMorph,
        onStart: onStartSVGMorph,
        crossCheck: crossCheckSVGMorph,
      },
      Util: {
        addPoints,
        bisect,
        getPolygon,
        validPolygon,
        getInterpolationPoints,
        pathStringToPolygon,
        distanceSquareRoot,
        midPoint,
        approximatePolygon,
        rotatePolygon,
        pathToString,
        pathToCurve,
        getTotalLength,
        getPointAtLength,
        polygonTools,
        roundPath,
      },
    },
  };
  Object.keys(Components).forEach((component) => {
    const compOps = Components[component];
    Components[component] = new Animation(compOps);
  });
  return {
    Animation,
    Components,
    Tween,
    fromTo,
    to,
    TweenCollection,
    allFromTo,
    allTo,
    Objects,
    Util,
    Easing,
    CubicBezier,
    Render,
    Interpolate: interpolate,
    Process: process_default,
    Internals: internals,
    Selector: selector,
    Version: "2.2.6",
  };
})();
