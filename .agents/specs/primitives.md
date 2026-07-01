# Primitives vs components

Status: **DONE**. The split is implemented. `src/components/Base/*` are the primitives; everything
else under `src/components/*` is a one-layer user component. This file records why + the current map.

## Why (the review that led here)

The two-layer model (`VBase*` = clean, no user defaults; `V*` = defaults-merged, user-facing) exists
to solve **one** real problem: a component that is composed _inside_ another component must NOT pick
up the user's global defaults. Example: a user sets `options.defaults.Button = { variant: 'outlined',
color: 'red' }`; the close button inside `VCard` must stay neutral, so `Card` renders `<VBaseButton>`
(clean), never `<VButton>` (which would inherit `outlined red`).

**Measured reality** (`grep <VBase* in src/components`): out of **68** component files, only ~13 are
ever used _inside_ another component. The other ~55 are **leaves** — nothing composes them:

- Used as foundations (≥1 internal consumer): `VBase` (primitive), `VBaseItem`, `VBaseButton`,
  `VBaseAvatar`, `VBaseIcon`, `VBaseFormInput`, `VBaseList` (+ `Item`), `VBaseContent`, `VBaseWrap`,
  `VBaseTransition*`, `VBaseRange*`, `VBaseDrawer`.
- Leaves (0 internal consumers): `Alert`, `Card`, `Modal`, `Tabs`, `Table`, `Select`, `Switch`,
  `Slider`, `Navbar`, `Footer`, `Sidebar`, `Container`, `Row`, `Col`, `Badge`, `Divider`, `Menu`,
  `Popover`, `Tooltip`, `Carousel`, `Accordions`, … (~55).

For a leaf, the `VBase*`/`V*` split buys **nothing**: no one needs the "clean" `VBase*`, so it is
just a dead global registration and a confusing name (`VBaseAlert` that nobody calls). anh Cảnh's
original worry (defaults leaking) only ever applies to the ~13 foundations.

## Decision

Split components into two explicit kinds:

- **Primitives** — `src/components/Base/*`. The shared foundations, used _inside_ other components.
  Registered as `VBase*`. They stay **neutral** (a primitive used internally must not pick up user
  defaults). `VBase` itself has no wrapper; the others also get a `V*` wrapper for direct user use
  (e.g. `VButton`).
- **Components** — everything else under `src/components/*` (not in `Base/`). **One layer, `V*`
  only**, receives defaults from `options.ts`. Internally they compose primitives when needed.

Registration lives in `src/index.ts`: a path containing `/Base/` → primitive (`VBase*` + wrapper);
any other path → one-layer `V*` (defaults-wrapped). See architecture.md.

```
src/components/Base/   ← primitives: VBase, VBaseItem, VBaseButton, VBaseAvatar, VBaseIcon,
                         VBaseContent, VBaseFormInput, VBaseList(+Item), VBaseChip, VBaseDrawer,
                         VBaseSheet, VBaseOverlay, VBaseLink, VBaseImage, VBaseWrap,
                         VBaseTransition*, VBaseRange*
src/components/*       ← Alert, Card, Modal, Tabs, Select, Navbar, ...  (V* only, has defaults)
```

Vue 3.5 still has **no built-in** for app-wide component defaults, so the primitive/defaults split
stays necessary; revisit only if Vue ships such an API.

## Primitive usage map (measured — internal consumers)

High use (clear foundations): `VBase` (12) · `VBaseItem` (8) · `VBaseButton` (6) ·
`VBaseFormInput` (6) · `VBaseAvatar` (6) · `VBaseList`/`ListItem` (3/2) · `VBaseTransitionCollapse`
(3) · `VBaseWrap`/`VBaseIcon`/`VBaseContent`/`VBaseDrawer`/`VBaseRangeTrack`/`VBaseRangeInput` (2).

Cross-cluster, single consumer (kept primitive so the consumer stays default-free):
`VBaseTransitionFade` (Avatar) · `VBaseSheet` (Tabs) · `VBaseOverlay` (Drawer) · `VBaseImage` (Card)
· `VBaseChip` (Select) · `VBaseLink` (Breadcrumbs). `VBaseButtonIcon` is Button's own child.

## Unused primitives — reviewed

- `VBaseTransitionSlide` — no consumer yet; kept as a transition building-block (Modal/Drawer polish
  will want it).
- `VBaseHover` — **deleted**. 0 consumers and wrong model (behavior-only wrapper → belongs to the
  `v-hover` directive / VueUse `useElementHover`).
- `Backdrop` (leaf) — **deleted**. Strict subset of `VBaseOverlay`, and both declared `.v-overlay`
  with different styles → import-order-dependent CSS collision.

## Related tech-debt (not fixed here)

- `src/components/Base/Item.vue` calls `useGenerateTailwindcss` **on the render path** (~line 6) —
  violates the performance rule and runs for every Button/Alert/Chip/List (VBaseItem has 8
  consumers). Move it onto the static `data-ui` path.
- `types/components.d.ts` is still a hand-maintained re-export list (the old generator is gone). Keep
  it in sync by hand when adding/moving a component, or bring back a small generator.
