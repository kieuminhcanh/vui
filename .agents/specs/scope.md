# Scope

Locked scope for VUI. Out-of-scope items are rejected unless anh Cảnh explicitly re-adds them.
VUI = Vuetify's prop-driven DX + Tailwind's static-CSS performance. "Fast & good-looking" means
props compile to **static** CSS ahead of time — cutting Vuetify's runtime cost, not rebuilding it.

## Target (locked direction)

- **Vue-core first.** Ship the component layer + defaults-wrapper generator as a **Vite plugin**
  that works in a plain Vue + Vite app. The current Nuxt module stays as a **thin wrapper** on top.
- **CSR first for v1.** `ssr: false` is intentional for now; SSR is a later phase. Don't block v1 on
  SSR-safe rewrites, but don't add new SSR-hostile patterns either.
- **Static CSS is the contract.** Color/variant/size → `data-ui` + pre-compiled attribute selectors.
  No Tailwind compiler on the render path (see engineering.md → "The performance rule").

## Foundation cleanup (do this before new Stage-1 components)

The base is not solid yet; adding components now just multiplies debt. In order:

1. **One color mechanism.** Converge on `data-ui` + `styles/variant.css`. Retire the duplicates
   (`usePropsToTailwindCss` runtime path, `variant-${variant}-${color}` classes in `Base/Index.vue`).
2. **Stop duplicating the theme.** `styles/default.css` hard-copies Tailwind's theme alongside
   `styles/theme.css` — collapse to one source.
3. **Consolidate prop-merge helpers.** ~5 near-identical filters exist; pick one, delete the rest.
4. **Remove dead scaffolding** — `Base/Test`, `useVuiTest.ts`, commented "Options 1/2" in `vite.ts`.
5. **One package manager** — resolve the `yarn@4` + `bun.lock` split during the Vite+ migration.

`useGenerateTailwindcss` is **kept on purpose** as a sandbox experiment — parked, not on any render
path. It is not part of the cleanup deletions.

## Components

### Done (exist under `src/runtime/components`)

Layout: `VApp` · `VLayout` · `VDock` · `VContainer` · `VMain` · `VSidebar` · `VNavbar` ·
`VFooter` · `VDrawer` · `VRow` · `VCol`
Content/action: `VButton` (+ `Group`, `Icon`) · `VLink` · `VAvatar` (+ `Group`) · `VImage` ·
`VIcon` · `VCard` · `VList` · `VChip` · `VBadge` · `VAlert` · `VAccordions` · `VBreadcrumbs` ·
`VDivider` · `VMenu` · `VTabs` · `VCarousel`
Overlay: `VModal` · `VOverlay` · `VPopover` · `VTooltip` · `VBackdrop` · `VSheet`
Form (partial/exists): `VForm` · `VInput` · `VTextarea` · `VSelect` · `VCheckbox` · `VRadio` ·
`VSwitch` · `VSlider` · `VRange` · `VProgress` · `VTable`

> "Exists" ≠ "done". Many still ride the duplicate styling paths above. When you next touch one,
> migrate it onto the static `data-ui` path — don't leave it on the runtime path.

### Stage 1 — finish/harden basics

Complete + polish the form + feedback set on the static CSS contract:
`VForm` · `VInput` · `VTextarea` · `VSelect` · `VCheckbox` · `VRadio` · `VTable` · `VPagination` ·
`VModal` · `VProgress` · `VTooltip`.

### Stage 2 — advanced

`VCalendar` · `VCarousel` · `VRating` · `VAutocomplete` · `VTree` · `VUpload`.

### Stage 3 — optimize & extend

Performance tuning · UX polish · feature breadth.

## Out of scope (v1) — do NOT build unless asked

- SSR-first support (deferred; CSR-first for v1).
- Runtime Tailwind compilation on the render path (banned — that's the anti-goal).
- A design-token theming UI / theme editor.
- Any new dependency for something Tailwind / VueUse / Vue built-ins already cover.
