# Patch: BigDesign `Modal` `removeChild` crash

## Symptom

Intermittently, navigating away from and back to any page that mounts a
BigDesign `Modal` throws:

```
Uncaught NotFoundError: Failed to execute 'removeChild' on 'Node': The node
to be removed is not a child of this node.
```

Reproduced by: open a list page, navigate into a detail page, use the "Back
to ..." link to return to the list, then repeat. Which record, or how many
repetitions, doesn't matter — only that a fresh instance of the list page
(and therefore a fresh `Modal` instance) mounts and unmounts each time.

Any component that renders a `Modal` is affected, not just the list
filters — the balance and details tabs, the row actions menu, and the
customers list all mount one.

## Root cause

`@bigcommerce/big-design`'s `Modal` component (`dist/{es,cjs}/components/Modal/Modal.js`),
from 5.0.0 through at least 5.1.0, manages its portal container manually,
outside React's own subtree:

```js
useEffect(() => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  setModalContainer(container);
}, []);

useEffect(() => {
  return () => {
    if (modalContainer) {
      document.body.removeChild(modalContainer);
    }
  };
}, [modalContainer]);
```

On mount, it always creates a `<div>` and appends it directly to
`document.body` (regardless of whether the modal is actually open). On
unmount, it removes that exact node — but with no check that the node is
still attached to `document.body` at that point.

This app's navigation pattern (`AppLink`s that push a new route rather than
`router.back()`) means "back" navigation mounts a genuinely new instance of
the page's component tree on every visit, so a fresh `Modal` mounts and
unmounts each time.
Combined with React 19's rendering/commit timing, an old `Modal` instance's
cleanup can fire after its container node has already been detached some
other way, and the unconditional `removeChild` throws.

## Fix

[`patches/@bigcommerce__big-design+modal-removechild-detached-node.patch`](../patches/@bigcommerce__big-design+modal-removechild-detached-node.patch)
adds a defensive check before removing the container:

```diff
- if (modalContainer) {
+ if (modalContainer && modalContainer.parentNode === document.body) {
    document.body.removeChild(modalContainer);
  }
```

Applied to both the ESM and CJS builds inside the package, since either may
be resolved depending on the bundler/build.

Managed via `pnpm patch` / `pnpm patch-commit`, and registered in
`pnpm-workspace.yaml` under `patchedDependencies`, so it's re-applied
automatically on every `pnpm install` — no manual step is needed to keep it
in place.

Two consequences worth knowing:

* **Install with `pnpm`.** `npm` and `yarn` don't read
  `pnpm-workspace.yaml`, so they install BigDesign unpatched and the crash
  comes back. `package.json`'s `packageManager` field declares the
  expectation, but only Corepack-aware tooling enforces it.
* **Re-check the patch when bumping BigDesign.** A version that fixes this
  upstream makes the patch fail to apply, which surfaces as an install error
  rather than a silent no-op — so you'll know to drop it.

## Alongside this patch

A related, but distinct, hazard was also found and fixed directly in this
app's own code (not requiring a patch): row-level `AppLink` components
(`src/components/ui/app-link.tsx`, wrapping `next/link`) attach a callback
ref that mounts/unmounts a link-tracking instance on every row re-render.
When a table's rows re-rendered via `router.push` (from sorting, pagination,
or filtering) while a `Modal` lived as a *sibling* rather than inside the
same always-mounted wrapper, the same class of DOM-reconciliation crash
could occur. The fix there is to nest any filters component that renders a
`Modal` inside `PendingOverlay` (see its comments in
`src/components/ui/pending-overlay.tsx`), so nothing that re-renders during
a client-side transition is a sibling of a portal-rendering component.

That fix alone did not resolve the crash described above — this patch was
still required for the back-navigation repro case.

## Revisiting this patch

This can be removed if/when a future `@bigcommerce/big-design` release fixes
`Modal`'s container-removal logic upstream (e.g. adds this same guard, or
switches to a React-managed portal lifecycle). Check the installed
version's `Modal.js` before assuming this patch is still necessary after any
`@bigcommerce/big-design` version bump.
