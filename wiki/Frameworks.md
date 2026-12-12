# Frameworks

KUTE.js is framework-agnostic: every integration follows the same pattern —
create the tween when the component mounts (or the target first exists),
start it there, and stop it on cleanup. There are no official wrapper
packages; the snippets below are the recommended patterns per framework,
using the plain `KUTE.to(...)` / `KUTE.fromTo(...)` interface (see
[Interface](./Interface.md)).

Two rules apply everywhere:

- **Client-only**: import and create tweens inside mount effects, never
  during render. KUTE (via its dependencies) touches `document`, so
  importing/creating tweens during SSR would fail — effects only run in
  the browser.
- **Always clean up**: call `tween.stop()` when the component unmounts or
  the effect re-runs, so no tween outlives its element.

### React

```tsx
import { useEffect, useRef } from "react";
import KUTE from "kute.js";

export function FadeIn() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const tween = KUTE.fromTo(
      ref.current,
      { opacity: 0 },
      { opacity: 1 },
      { duration: 600, easing: "easingCubicOut" },
    );
    tween.start();
    return () => tween.stop();
  }, []);

  return <div ref={ref}>Hello</div>;
}
```

With React 19 + `@tanstack/react-query`, prefetch on the server and let
KUTE handle only the reveal animation on mount (see the react-query
example in `examples/`).

### Solid

```tsx
import { createEffect, onCleanup } from "solid-js";
import KUTE from "kute.js";

export function FadeIn() {
  let el: HTMLDivElement | undefined;

  createEffect(() => {
    if (!el) return;
    const tween = KUTE.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1 },
      { duration: 600, easing: "easingCubicOut" },
    );
    tween.start();
    onCleanup(() => tween.stop());
  });

  return <div ref={el}>Hello</div>;
}
```

Solid's fine-grained reactivity means the effect re-runs only when its
tracked signals change; starting the tween inside `createEffect` (with
`onCleanup` stopping it) matches that lifecycle. See the solid-query
example in `examples/` for the query-client variant.

### Vue

```vue
<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import KUTE from "kute.js";

const el = ref(null);
let tween;

onMounted(() => {
  tween = KUTE.fromTo(
    el.value,
    { opacity: 0 },
    { opacity: 1 },
    { duration: 600, easing: "easingCubicOut" },
  );
  tween.start();
});

onUnmounted(() => tween?.stop());
</script>

<template>
  <div ref="el">Hello</div>
</template>
```

For reactive retriggering, drive `tween.stop()` + a fresh `KUTE.fromTo`
from a `watch` on the relevant ref instead of reusing one tween.

### Svelte

An action is the idiomatic fit: the tween's lifetime follows the element.

```js
import KUTE from "kute.js";

export function tweenAction(node, { from, to, options }) {
  const tween = KUTE.fromTo(node, from, to, options);
  tween.start();
  return {
    destroy() {
      tween.stop();
    },
  };
}
```

```svelte
<script>
  import { tweenAction } from "./actions.js";
</script>

<div
  use:tweenAction={{
    from: { opacity: 0 },
    to: { opacity: 1 },
    options: { duration: 600, easing: "easingCubicOut" },
  }}
>
  Hello
</div>
```

Prefer actions over `$effect` for one-shot element animations: Svelte
calls `destroy` on unmount, which is exactly the cleanup the tween needs.
