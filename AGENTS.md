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

> **Migration status:** the `vp` block above is the standard Vite+ preamble, but VUI hasn't been
> migrated onto Vite+ yet (`vite-plus` isn't in `package.json`; the repo still has a mixed
> `yarn@4` + `bun.lock` state). Until the migration lands, **don't require `vp check`/`vp test`** —
> validate with the existing `package.json` scripts (`lint`, `test`, `dev:prepare`, `dev`). Turning
> the `vp` checklist on is part of the migration, not a prerequisite for everyday work.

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

Vue 3 (`<script setup lang="ts">`) · Tailwind CSS 4 · TypeScript · Nuxt Kit (module packaging) · Vite+ (`vp`).

- **Distribution today:** a Nuxt module (`src/module.ts`) — auto-imports components (`v` prefix),
  injects styles, generates the `V*` defaults-wrapper layer at build time.
- **Direction (locked):** Vue-core first via a Vite plugin; Nuxt stays a thin wrapper on top.
  See `.agents/specs/scope.md` → "Target".
- **Toolchain migration:** moving package/validate tooling to Vite+ (`vp`). The repo still has a
  mixed `yarn@4` + `bun.lock` state — clean this up as part of the migration, don't add to it.

## The two-layer component model (read this before touching any component)

Every component exists in **two layers**:

```
src/runtime/components/Base/Button/Index.vue   ← the real component (props + template + style)
        ↓  generated at build time by src/module.ts + src/vui/vite.ts
virtual:vui-components-Button  →  <VButton>     ← thin wrapper users actually use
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
Vue built-ins → VueUse → Nuxt Kit. Prefer a **static Tailwind class** over any runtime CSS
generation. Read the tech's `llms.txt` / query the Vue MCP before writing custom code.
