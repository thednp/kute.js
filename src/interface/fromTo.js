import selector from "../util/selector";
import connect from "../objects/connect";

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
export default function fromTo(element, startObject, endObject, optionsObj) {
  const options = optionsObj || {};
  return new TweenConstructor(selector(element), startObject, endObject, options);
}
