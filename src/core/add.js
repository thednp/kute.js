import Tweens from "../objects/tweens";

/**
 * KUTE.add(Tween)
 *
 * @param {import("../../types/index.d.ts").Tween} tw a new tween to add
 */
const add = (tw) => Tweens.push(tw);

export default add;
