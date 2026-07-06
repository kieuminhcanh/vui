# Engineering rules

## Rule 0 — Reuse first, never reinvent

**Do not build what the platform already provides.** Before writing custom code, check in this
priority order (use the highest layer that fits):

1. **Native CSS / Tailwind 4** — utilities, `@apply`, attribute selectors, CSS variables, container
   queries. A static Tailwind class always beats runtime CSS generation.
2. **Vue 3 built-ins** — `computed`, `provide/inject`, `defineModel`, slots, `<component :is>`,
   `Teleport`, `Transition`.
3. **VueUse** — `useElementBounding`, `useEventListener`, `onClickOutside`, `useVModel`,
   `useResizeObserver`… before hand-rolling DOM/reactivity helpers.
4. **Vite / Vite+** — dev/build capabilities, plugins, `import.meta.glob`, the `vp` toolchain.

If a layer covers it → **do not custom**. Only custom after confirming none of the above fits.

### Before coding any feature

- Identify which layer above it belongs to.
- **Query the Vue MCP first** (`vue_docs_search`, `vue_api_lookup`, `vue_get_related`; activate
  VueUse/Nuxt via `set_framework_preferences`).
- If MCP is thin, read the tech's `llms.txt` → its specific page (Tailwind 4, VueUse, Vite+).
- Pull a doc page into `.agents/docs/` only when worth keeping for repeated reference.
- Cite the doc/section when it drives a decision.

## Principle

**KISS > DRY**. Fail-fast, throw early. Minimum viable code. No speculative features,
no abstraction for a single use.

## The performance rule (VUI's whole reason to exist)

**Props map to STATIC CSS. No Tailwind compiler on the client render path.**

- Prop → `data-ui="variant:solid color:primary size:md"` → matched by a **pre-compiled**
  attribute selector in `src/styles/*.css`. This is the fast path — keep it fast.
- Only generate CSS at runtime for **arbitrary values that can't be enumerated** (e.g. an odd
  `width={137}`) — and even then, prefer inline `style` over injecting CSS rules.
- `useGenerateTailwindcss` (runtime Tailwind `compile()` in the browser) is a **sandbox /
  experiment**, kept on purpose per anh Cảnh. **Do NOT wire it into any component's default render
  path.** New/refactored components must not call it. If you touch a component that still does,
  flag it — don't spread it.

## Styling conventions

- One color/variant mechanism: **`data-ui` + static attribute selectors** (`styles/variant.css`).
  Do not add a second or third parallel mechanism.
  - Known duplication to converge: `usePropsToTailwindCss` (runtime) and the
    `variant-${variant}-${color}` classes in `Base/Index.vue` overlap with `variant.css`.
    Consolidate onto `data-ui`; don't extend the duplicates.
- Theme tokens live in `styles/theme.css` (`--color-primary`, `--color-*-surface`, …).
  `styles/default.css` currently hard-copies Tailwind's theme — treat as generated, don't hand-edit;
  the migration should stop duplicating it.
- Component-local CSS goes in the SFC `<style>` with `@reference "../../styles/theme.css"` +
  `@apply`. No inline arbitrary Tailwind for structural styles.
- **Render through `<VBase>` to get color/variant.** `Base/Index.vue` is the ONLY component that
  sets `--vui-color`/`--vui-on-color` from the `color` prop; `variant.css` reads those vars. A
  component that renders a raw `<span>`/`<div>` (bypassing `VBase`) will NOT show variant/color.
  For a non-`div` element use `<VBase tag="span">` (see `Base/Chip`, `Badge`), not a raw tag.
- **Component-local `<style>` is LAYOUT ONLY.** Keep only structural utilities the size system can't
  express — e.g. `inline-flex items-center gap-*`, `font-medium`. Do NOT hard-code sizing that a prop
  owns: padding, `text-*`, height. Those come from the `size` prop via the size classes
  (`v-base-size`, `v-text-size`, `v-input-size`, … in `styles/size.css`) — add the class, let
  `size` drive it.
- **Default prop values live in `src/options.ts`, never in the component.** Don't fall back with
  `:size="props.size ?? 'xs'"` or `withDefaults`/destructure defaults for style props — set the
  component's default under its key in `options.ts` (the Vuetify-style knob). The generated `V*`
  wrapper merges it in.

## Stack conventions

- Vue 3 SFC, `<script setup lang="ts">`, TypeScript everywhere.
- Author the component in the right folder: a **primitive** (used inside others) goes in
  `src/components/Base/*` → registered `VBase*` + generated `V*` wrapper; a **leaf** (nothing composes
  it) goes in `src/components/*` → one layer `V*` only. See `.agents/specs/primitives.md`. Either way
  the `V*` defaults-wrapper is generated — never hand-write a `V*` wrapper.
- Register component defaults in `src/options.ts` under the component's key — that's the
  Vuetify-style knob. Don't hard-code defaults inside the component when they belong in options.
- Props: extend the shared base prop interfaces (`BaseProps`, `BaseItemProps`, …) instead of
  redefining `variant/color/size/rounded/shadow`.
- Icons via the `$name` alias resolved from `options.icons` (see `icons.ts`), not raw icon strings.

## Hard limits

- Component / file > 300 lines → split before adding more.
- A function doing more than one job → extract.
- A prop-filtering / merge helper duplicated a **4th** time → stop and consolidate. There are
  already ~5 near-identical ones (`useDataFilter`, `useDataUi`, `useVuiBind`, `getBindData`,
  `mergeLeftProps`); converge, don't add.

## Tooling — Vite+ (`vp`) + bun

- Run the playground: `vp run dev` (Vite dev server, `root: 'playground'`).
- Validate: `vp check` (format + lint) — note `vp check` does **not** type-check.
- Types: `bunx vue-tsc --noEmit -p tsconfig.json`. Run it separately after edits.
- Package manager: **bun** (`bun.lock`). Don't add a second lockfile or a second package manager.
- No bundle step — VUI ships raw `src/`. Don't add `vp pack`/tsdown (it can't compile `.vue` without
  extra deps anh Cảnh rejected).

## Style

- Comments: **English only**.
- Surgical edits only — touch the requested lines, no drive-by reformatting.
- Remove an import/var/fn only if _your_ change made it unused.
- No leftover scaffolding. `Base/Test`, `useVuiTest.ts`, and commented-out "Options 1/2" blocks are
  dead code — remove on sight when you're already editing that file.
