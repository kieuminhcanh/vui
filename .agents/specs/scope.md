# Scope

Locked scope for VUI. Out-of-scope items are rejected unless anh Cảnh explicitly re-adds them.
VUI = Vuetify's prop-driven DX + Tailwind's static-CSS performance. "Fast & good-looking" means
props compile to **static** CSS ahead of time — cutting Vuetify's runtime cost, not rebuilding it.

## Target (locked direction)

- **Vue-core first (done).** VUI ships as a **Vue plugin** (`Vui`) + a **Vite plugin** (`vui()`) that
  work in a plain Vue + Vite app, no Nuxt. It ships **raw `src/`** source (no bundle). A Nuxt wrapper
  can come later as a thin layer, but is not in v1.
- **CSR first for v1.** `ssr: false` is intentional for now; SSR is a later phase. Don't block v1 on
  SSR-safe rewrites, but don't add new SSR-hostile patterns either.
- **Static CSS is the contract.** Color/variant/size → `data-ui` + pre-compiled attribute selectors.
  No Tailwind compiler on the render path (see engineering.md → "The performance rule").

## Foundation cleanup (do this before new Stage-1 components)

The base is not solid yet; adding components now just multiplies debt. In order:

1. ~~**One color mechanism.**~~ — DONE. `VBase` emits `data-ui` tokens + `--vui-color`/`--vui-on-color` CSS
   variables; `variant.css` is 4 color-agnostic static rules. Runtime path removed from render
   (`mergeLeftProps` no longer calls `useGenerateTailwindcss`; `Base/Item.vue` passes plain props).
   `useGenerateTailwindcss` itself stays exported as the parked sandbox.
2. ~~**Stop duplicating the theme.**~~ — DONE. Deleted `styles/default.css` (375-line hard copy);
   `useGenerateTailwindcss` imports `tailwindcss/theme.css?raw` instead.
3. ~~**Consolidate prop-merge helpers.**~~ — DONE. Kept `useDataUi` + `useDataFilter` (+
   `useVuiSlotChildren`, `useCompareVNodeName`). Deleted `useVuiBind`, `useVuiBindObject`,
   `useVuiPrepareProps`, `useVuiPropsFilter`, `useToRefsProps`, `getBindData`, `useEmitAsProps`,
   `VUI_UI_KEYS`. Chip/Sheet/Progress now compose `VBase` (also fixed their lost colors — the old
   helper emitted `data-ui` but never set `--vui-color`); Form binds `@submit` + `useDataUi`
   directly; Image/Carousel use `useDataFilter`.
4. ~~**Remove dead scaffolding**~~ — DONE. Deleted `Test/`, `useVuiTest.ts`, `Backdrop/` (duplicated
   `VBaseOverlay` and its `.v-overlay` CSS collided with Overlay's), `Base/Hover/` (0 consumers;
   hover behavior belongs to the `v-hover` directive / VueUse `useElementHover`).

`useGenerateTailwindcss` is **kept on purpose** as a sandbox experiment — parked, not on any render
path. It is not part of the cleanup deletions.

## Components

### Done (exist under `src/components`)

Layout: `VApp` · `VLayout` · `VDock` · `VContainer` · `VMain` · `VSidebar` · `VNavbar` ·
`VFooter` · `VDrawer` · `VRow` · `VCol`
Content/action: `VButton` (+ `Group`, `Icon`) · `VLink` · `VAvatar` (+ `Group`) · `VImage` ·
`VIcon` · `VCard` · `VList` · `VChip` · `VBadge` · `VAlert` · `VAccordions` · `VBreadcrumbs` ·
`VDivider` · `VMenu` · `VTabs` · `VCarousel`
Overlay: `VModal` · `VOverlay` · `VPopover` · `VTooltip` · `VSheet`
Form (partial/exists): `VForm` · `VInput` · `VTextarea` · `VSelect` · `VCheckbox` · `VRadio` ·
`VSwitch` · `VSlider` · `VRange` · `VProgress` · `VTable`

> "Exists" ≠ "done". Many still ride the duplicate styling paths above. When you next touch one,
> migrate it onto the static `data-ui` path — don't leave it on the runtime path.

### Stage 1 — finish/harden basics

Complete + polish the form + feedback set on the static CSS contract:
`VForm` · `VInput` · `VTextarea` · `VSelect` · `VCheckbox` · `VRadio` · `VTable` · `VPagination` ·
`VModal` · `VProgress` · `VTooltip` · `VToast` · `VSkeleton`.

Order: **harden the existing form set first** (migrate Input/Select/Checkbox/Radio/… fully onto
the static `data-ui` path), then build the new ones (`VPagination`, `VToast`, `VSkeleton`).

- `VToast` — corner notifications; queue + teleport, reuse `VBaseOverlay`/`VAlert` pieces.
- `VSkeleton` — loading placeholder; pure static CSS (fits the contract, cheap).

### Stage 2 — advanced

`VCalendar` · `VCarousel` · `VRating` · `VAutocomplete` · `VTree` · `VUpload` · `VStepper`.

### Stage 3 — optimize & extend

Performance tuning · UX polish · feature breadth. Parked refactors that belong here:

- **Merge `VSlider` + `VRanges` + `Base/Range`** into one slider (prop decides single vs multi
  thumb, Vuetify-style shared base). Today: 3 parallel range implementations.
- **Shared positioning core for `VMenu` / `VPopover` / `VTooltip`** — each currently does its own
  placement logic; converge on one utility.

## Out of scope (v1) — do NOT build unless asked

- SSR-first support (deferred; CSR-first for v1).
- Runtime Tailwind compilation on the render path (banned — that's the anti-goal).
- A design-token theming UI / theme editor.
- Any new dependency for something Tailwind / VueUse / Vue built-ins already cover.
