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

## The two-layer component model (read this before touching any component)

Every component exists in **two layers**:

```
src/runtime/components/Base/Button/Index.vue   ← the real component (props + template + style)
        ↓  scanned by import.meta.glob in src/index.ts, wrapped with defaults
<VButton>   ← thin wrapper users actually use
```

The wrapper does ONE job: **merge defaults** in order
`attrs → options.defaults.Base → options.defaults.Button → inherited(inject)`, then render
`VBaseButton`. Centralized defaults live in `src/runtime/options.ts` (the Vuetify-like knob).

**Never hand-write a `V*` wrapper.** Author the `Base/*` component; the wrapper is generated.

## Before you start

1. Read `.agents/rules/engineering.md` (code conventions) and `.agents/rules/workflow.md` (process).
2. Read `.agents/docs/architecture.md` (two-layer model) and `.agents/docs/styling.md` (the `data-ui`
   static-CSS system — the whole performance story).
3. Check `.agents/specs/scope.md` — anything outside the locked scope is rejected by default.

**Reuse first (Rule 0):** never build what the platform provides. Priority: native CSS/Tailwind →
Vue built-ins → VueUse → Vite/Vite+. Prefer a **static Tailwind class** over any runtime CSS
generation. Read the tech's `llms.txt` / query the Vue MCP before writing custom code.
