<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

> **Toolchain:** VUI is on **Vite+ (`vp`) + bun**. Run the playground with `vp run dev`. Validate
> with `vp check` (format + lint) and `bunx vue-tsc --noEmit` for types (`vp check` does not
> type-check). There is no Nuxt and no bundle step — VUI ships raw `src/` source.

# VUI (Vue UI)

A **fast, good-looking, Tailwind-powered** Vue 3 component framework.
Goal: the DX of **Vuetify** (declarative props + centralized defaults) with the performance of
**static Tailwind CSS** — no runtime CSS compiler on the hot path.

> Author context: anh Cảnh is an ex-Vuetify core dev. VUI keeps Vuetify's prop-driven ergonomics but
> drops its runtime cost. **Prop → static CSS via `data-ui` attribute selectors**, compiled ahead of
> time — this is the core bet. See `.agents/docs/architecture.md`.

## Where things live

Only this file lives at the repo root. Everything else AI-facing goes under `.agents/`:

- `AGENTS.md` — this file. Entry point + index only.
- `.agents/rules/` — **how** to build. Read before writing any code.
- `.agents/specs/` — **what** to build (locked component scope + roadmap).
- `.agents/docs/` — reference material (architecture, styling system, component conventions).

## Stack

Vue 3 (`<script setup lang="ts">`) · Tailwind CSS 4 · TypeScript · Vite+ (`vp`) · bun.

- **Distribution:** ship **raw `src/`** (`.ts` + `.vue`), no bundle. A **Vue plugin** (`src/index.ts`)
  registers `VBase*` + generates the `V*` defaults wrappers; a **Vite plugin** (`src/vite.ts`,
  `vui()`) registers the `#vui/*` aliases. Users write `app.use(Vui)` + `plugins: [vue(), vui()]`.
- **CSR first for v1.** SSR is a later phase. See `.agents/specs/scope.md` → "Target".

## Component model: primitives vs leaves (read this before touching any component)

Two kinds of components, decided **by folder** (see `.agents/specs/primitives.md`):

```
src/components/Base/Button/Index.vue   ← PRIMITIVE (used inside other components)
        ↓  scanned by import.meta.glob in src/index.ts
<VBaseButton>   ← registered raw (neutral, NO user defaults) — composed internally
<VButton>       ← + generated defaults-wrapper for direct user use

src/components/Alert/Index.vue         ← LEAF (nothing composes it)
        ↓
<VAlert>        ← ONE layer only, defaults-wrapped. No VBaseAlert.
```

- **Primitive** = in `src/components/Base/*`. Registered as `VBase*` (neutral) so a component
  composed _inside_ another (e.g. Card's close button) never inherits the user's global defaults.
  Also gets a `V*` wrapper for direct use (except root `VBase`).
- **Leaf** = anywhere else under `src/components/*`. **One layer, `V*` only**, defaults-merged.
  The split buys a leaf nothing, so no `VBase*` is registered for it.

The defaults-wrapper merges in order `attrs → options.defaults.Base → options.defaults.<Name> →
inherited(inject)`. Centralized defaults live in `src/options.ts` (the Vuetify-like knob).

**Never hand-write a `V*` wrapper** — it's generated. Author the `Base/*` (primitive) or the
leaf component directly.

## Before you start

1. Read `.agents/rules/engineering.md` (code conventions) and `.agents/rules/workflow.md` (process).
2. Read `.agents/docs/architecture.md` (primitives vs leaves), `.agents/specs/primitives.md` (which
   components are primitives, and why), and `.agents/docs/styling.md` (the `data-ui` static-CSS
   system — the whole performance story).
3. Check `.agents/specs/scope.md` — anything outside the locked scope is rejected by default.

**Reuse first (Rule 0):** never build what the platform provides. Priority: native CSS/Tailwind →
Vue built-ins → VueUse → Vite/Vite+. Prefer a **static Tailwind class** over any runtime CSS
generation. Read the tech's `llms.txt` / query the Vue MCP before writing custom code.
