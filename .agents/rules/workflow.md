# Workflow rules

## Build approach

- Write clean, minimal Vue. Vuetify is an **ergonomics reference** (prop API, centralized defaults),
  not a source to copy — never port its runtime cost.
- Add a prop / variant only when it's actually needed now (YAGNI). No speculative options.

## Work unit

- One small, runnable slice at a time (one component, or one layer of one component) → anh Cảnh
  reviews → next. No big-bang rewrites. Shortest working diff wins.
- When adding a component: author `Base/<Name>/Index.vue`, register defaults in
  `src/runtime/options.ts`, verify the generated `V<Name>` wrapper renders in `playground/`.

## Per-feature checklist

0. **Reuse check first** (engineering.md Rule 0): which layer covers this — native CSS/Tailwind, a
   Vue built-in, VueUse, or Nuxt Kit? Query the Vue MCP / read `llms.txt` before deciding to custom.
1. Read the matching spec in `.agents/specs/`.
2. Author the `Base/*` component (props extend the shared base interfaces).
3. Styling on the **static `data-ui` path** — a pre-compiled attribute selector, not runtime CSS.
   Never call `useGenerateTailwindcss` on the render path.
4. Register defaults in `options.ts`; confirm `V<Name>` picks them up in `playground/`.
5. Validate before declaring done. VUI isn't on Vite+ yet — use the current `package.json` scripts
   (`lint`, `test`; `dev:prepare` + `dev` for the playground), not `vp check`/`vp test`.
6. Leave one runnable check for any non-trivial logic.

## Guardrails (stop and ask via §Question)

- Adding a **new dependency**, a **second styling mechanism**, or a **new prop-merge helper**.
- Anything outside `.agents/specs/scope.md`.
- Destructive/irreversible ops (deleting components, force-push, dropping the wrapper generator).

## Git

- `main` is the default branch. **Never auto-push.** Never commit secrets or `.env`.
- Commit only when asked.

## Retry limit

- Max 3 attempts on the same root cause → stop and report: tried → why it failed → options.
