import selector from "../util/selector";
import connect from "../objects/connect";

const { tween: TweenConstructor } = connect;

/**
 * The `KUTE.to()` static method returns a new Tween object
 * for a single `HTMLElement` at its current state.
 *
 * @param {Element} element target element
 * @param {import("../../types/index.d.ts").tweenProps} endObject
 * @param {import("../../types/index.d.ts").tweenOptions} optionsObj tween options
 * @returns {import("../../types/index.d.ts").Tween} the resulting Tween object
 */
export default function to(element, endObject, optionsObj) {
  const options = optionsObj || {};
  options.resetStart = endObject;
  return new TweenConstructor(selector(element), endObject, endObject, options);
}
