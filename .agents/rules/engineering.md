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
4. **Nuxt Kit** — module packaging, auto-imports, virtual modules (already used in `src/module.ts`).

If a layer covers it → **do not custom**. Only custom after confirming none of the above fits.

### Before coding any feature

- Identify which layer above it belongs to.
- **Query the Vue MCP first** (`vue_docs_search`, `vue_api_lookup`, `vue_get_related`; activate
  VueUse/Nuxt via `set_framework_preferences`).
- If MCP is thin, read the tech's `llms.txt` → its specific page (Tailwind 4, VueUse, Nuxt Kit).
- Pull a doc page into `.agents/docs/` only when worth keeping for repeated reference.
- Cite the doc/section when it drives a decision.

## Principle

**KISS > DRY**. Fail-fast, throw early. Minimum viable code. No speculative features,
no abstraction for a single use.

## The performance rule (VUI's whole reason to exist)

**Props map to STATIC CSS. No Tailwind compiler on the client render path.**

- Prop → `data-ui="variant:solid color:primary size:md"` → matched by a **pre-compiled**
  attribute selector in `src/runtime/styles/*.css`. This is the fast path — keep it fast.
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

## Stack conventions

- Vue 3 SFC, `<script setup lang="ts">`, TypeScript everywhere.
- Author **`Base/*` components only**; the `V*` defaults-wrapper is generated (see architecture.md).
  Never hand-write a `V*` wrapper.
- Register component defaults in `src/runtime/options.ts` under the component's key — that's the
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

## Tooling — validate with current scripts; Vite+ (`vp`) is the migration target

VUI is **not on Vite+ yet** (`vite-plus` isn't in `package.json`). Until it is:

- Validate with the existing `package.json` scripts: `lint`, `test`, and `dev:prepare` / `dev` for
  the playground. Check `package.json` scripts first; don't invent ad-hoc commands.
- Do **not** require `vp check` / `vp test` yet — turning that on is part of the migration.
- The dev app: `src/module.ts` builds + the `playground/` Nuxt app runs it (`dev:prepare` → `dev`).
- One package manager only. The mixed `yarn@4` + `bun.lock` state is a bug to fix during the Vite+
  migration, not a pattern to copy.

## Style

- Comments: **English only**.
- Surgical edits only — touch the requested lines, no drive-by reformatting.
- Remove an import/var/fn only if _your_ change made it unused.
- No leftover scaffolding. `Base/Test`, `useVuiTest.ts`, and commented-out "Options 1/2" blocks are
  dead code — remove on sight when you're already editing that file.
