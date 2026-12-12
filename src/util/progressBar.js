import KEC from "../objects/kute";
import connect from "../objects/connect";
import selector from "./selector";

/**
 * ProgressBar
 *
 * @class
 * A progress bar utility for KUTE.js that will connect
 * a target `<input type="slider">`. with a Tween instance
 * allowing it to control the progress of the Tween.
 *
 * Note: the action methods below are deliberately invoked with varying
 * `this` values — `updateBar` runs as a tween method, the others as
 * element event listeners — coordinated via the `tween`/`toolbar`
 * properties cross-assigned in the constructor. Do not "fix" the
 * unbound-method warnings by binding them; that breaks the dispatch.
 */
export default class ProgressBar {
  /**
   * @constructor
   * @param {HTMLElement} el target or string selector
   * @param {import("../../types/index.d.ts").Tween} multi when true returns an array of elements
   */
  constructor(element, tween) {
    this.element = selector(element);
    this.element.tween = tween;
    this.element.tween.toolbar = this.element;
    this.element.toolbar = this;
    [this.element.output] = this.element.parentNode.getElementsByTagName("OUTPUT");

    // invalidate
    if (!(this.element instanceof HTMLInputElement)) {
      throw TypeError("Target element is not [HTMLInputElement]");
    }
    if (this.element.type !== "range") {
      throw TypeError("Target element is not a range input");
    }
    if (!(tween instanceof connect.tween)) {
      // eslint-disable-next-line typescript/no-base-to-string -- diagnostic message coercion is intentional
      throw TypeError(`tween parameter is not [${String(connect.tween)}]`);
    }

    this.element.setAttribute("value", 0);
    this.element.setAttribute("min", 0);
    this.element.setAttribute("max", 1);
    this.element.setAttribute("step", 0.0001);

    // eslint-disable-next-line typescript/unbound-method -- dual-this dispatch: invoked as a tween method (this = tween)
    this.element.tween._onUpdate = this.updateBar;

    // eslint-disable-next-line typescript/unbound-method -- dual-this dispatch: invoked as an element listener (this = element)
    this.element.addEventListener("mousedown", this.downAction, false);
  }

  updateBar() {
    const tick = 0.0001;
    const { output } = this.toolbar;

    // let progress = this.paused ? this.toolbar.value
    // : (KEC.Time() - this._startTime) / this._duration;
    // progress = progress > 1 - tick ? 1 : progress < 0.01 ? 0 : progress;

    let progress;
    if (this.paused) {
      progress = this.toolbar.value;
    } else {
      progress = (KEC.Time() - this._startTime) / this._duration;
    }

    // progress = progress > 1 - tick ? 1 : progress < 0.01 ? 0 : progress;
    if (progress > 1 - tick) progress = 1;
    if (progress < 0.01) progress = 0;

    const value = !this._reversed ? progress : 1 - progress;
    this.toolbar.value = value;
    // eslint-disable-next-line no-bitwise
    if (output) output.value = `${((value * 10000) >> 0) / 100}%`;
  }

  toggleEvents(action) {
    // add passive handler ?
    // eslint-disable-next-line typescript/unbound-method -- dual-this dispatch: invoked as an element listener (this = element)
    this.element[`${action}EventListener`]("mousemove", this.moveAction, false);
    // eslint-disable-next-line typescript/unbound-method -- dual-this dispatch: invoked as an element listener (this = element)
    this.element[`${action}EventListener`]("mouseup", this.upAction, false);
  }

  updateTween() {
    // make sure we never complete the tween
    const progress =
      (!this.tween._reversed ? this.value : 1 - this.value) * this.tween._duration - 0.0001;

    this.tween._startTime = 0;
    this.tween.update(progress);
  }

  moveAction() {
    this.toolbar.updateTween.call(this);
  }

  downAction() {
    if (!this.tween.playing) {
      this.tween.start();
    }

    if (!this.tween.paused) {
      this.tween.pause();
      this.toolbar.toggleEvents("add");

      KEC.Tick = cancelAnimationFrame(KEC.Ticker);
    }
  }

  upAction() {
    if (this.tween.paused) {
      if (this.tween.paused) this.tween.resume();

      this.tween._startTime =
        KEC.Time() - (!this.tween._reversed ? this.value : 1 - this.value) * this.tween._duration;

      this.toolbar.toggleEvents("remove");
      KEC.Tick = requestAnimationFrame(KEC.Ticker);
    }
  }
}
