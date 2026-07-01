# Architecture — primitives vs leaf components

**Main idea: two kinds of components, decided by folder.** A **primitive** in `Base/*` is registered
raw as `VBase*` (neutral) so it can be composed inside other components without inheriting user
defaults, and also gets a generated `V*` wrapper. A **leaf** (anywhere else under `components/*`) gets
**only** a defaults-wrapped `V*`. You author the component; the Vue plugin generates the wrappers.
See `.agents/specs/primitives.md`.

```
PRIMITIVE — src/components/Base/Button/Index.vue    ← the REAL component (props + template + <style>)
        │  scanned by import.meta.glob in src/index.ts
        ├─ registered raw as "VBaseButton"          ← neutral, composed inside other components
        └─ createDefaultsWrapper → "VButton"        ← defaults-merged, for direct user use

LEAF — src/components/Alert/Index.vue               ← the REAL component
        │
        └─ createDefaultsWrapper → "VAlert"         ← ONE layer only, no VBaseAlert
```

## How the library ships

VUI ships **raw `src/` source** (`.ts` + `.vue`) — it does not bundle. The user's own Vite
(`@vitejs/plugin-vue` + Tailwind, which every Vite app already has) compiles the `.vue` files.

- `package.json` `exports`: `.` → `./src/index.ts`, `./vite` → `./src/vite.ts`,
  `./styles` → `./src/styles/index.css`. `files: ["src"]`. No `dist`.
- `import.meta.glob` in `src/index.ts` runs on the **user's** Vite (glob is Vite-only) — fine,
  because we ship raw source that Vite processes.

## Who does what

- `src/index.ts` — the **Vue plugin** (`Vui`). On `install()` it:
  1. Merges `defaultOptions` (from `src/options.ts`) with the user's options, then
     `app.provide('vui:options', options)`.
  2. `import.meta.glob('./components/**/*.vue', { eager: true })` to load every component.
  3. Branches by path:
     - path contains `/Base/` (or name is `VBase`) → **primitive**: register raw as `VBase<Name>` so
       internal templates resolve it, plus a user-facing `V<Name>` wrapper via
       `createDefaultsWrapper` (root `VBase` gets no wrapper).
     - any other path → **leaf**: register only the defaults-wrapped `V<Name>`.
- `src/vite.ts` — the **Vite plugin** (`vui()`). Registers the `#vui/*` path aliases through the
  `config()` hook so the shipped `.vue` source resolves without any user-side alias config. The user
  writes `plugins: [vue(), tailwindcss(), vui()]`.
- `src/options.ts` — the centralized defaults + icons (the Vuetify-like knob).
- `src/utils/injection-keys.ts` — `propsKey(name)`, a lazy `Symbol` factory (Map-cached) for
  the per-component inherited-props injection key.

## What the wrapper actually does

From `createDefaultsWrapper` (`src/index.ts`), each `V<Name>`:

1. Reuses the base component's `.props` as its own props.
2. Injects `'vui:options'` (string key) and the parent's inherited props (`propsKey(optionKey)`).
3. Merges in order: `attrs → options.defaults.Base → options.defaults.<Name> → inherited(inject)`
   via `mergeProps`, then folds those onto the component's own props with `mergeLeftProps`.
4. Renders `h(base, mergedProps, slots)`.

So a default set once in `options.ts` (e.g. `Button: { variant: 'solid', color: 'primary' }`) flows
into every `<VButton>` without the user repeating it — Vuetify's ergonomics, resolved at the wrapper
boundary, not by a runtime theme engine.

**Rule:** author the primitive `Base/<Name>/Index.vue` or the leaf `<Name>/Index.vue` — never the
`V<Name>` wrapper (it's generated). Register defaults in `options.ts` under the `<Name>` key, not
hard-coded inside the component.

## Naming

Component name = `V` + PascalCase(path from `components/`). Primitive `Base/Button/Index.vue` →
`VBaseButton`; its wrapper drops `Base` → `VButton`. Leaf `Alert/Index.vue` → `VAlert` directly. The
option key is the name without `V`/`Base` (`Button`, `Alert`).

## Base composition

`Base/Index.vue` (`VBase`) is the primitive: it renders a `<component :is="tag">` and maps
`variant/color/size/rounded/shadow/width/height` to classes. `Base/Item.vue` (`VBaseItem`) builds on
it (avatar + content + start/end slots + click/loading) and is the shared body for `Button`, `List`,
`Chip`, etc. Prefer extending these primitives over re-implementing the same prop handling.

## Direction (locked, see specs/scope.md)

Vue-core first: the plugin pair (`Vui` + `vui()`) runs in a plain Vue + Vite app with no Nuxt. A
Nuxt wrapper can come later as a thin layer on top, but keep new code Nuxt-agnostic — don't reach for
Nuxt-only APIs when a Vue/Vite equivalent exists.
