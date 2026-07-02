# Styling — the `data-ui` static-CSS system

**Main idea: a prop becomes a `data-ui` token, and a PRE-COMPILED attribute selector styles it.**
No Tailwind runs in the browser on the render path. This is VUI's entire performance story.

## The flow

```
<VButton variant="solid" color="primary" size="md" />
        │  wrapper merges defaults → VBase
        ▼
<button data-ui="variant:solid color:primary size:md"
        style="--vui-color: var(--color-primary); --vui-on-color: var(--color-primary-surface, ...)">
        │  matched by ONE static rule per variant, color read from the variable
        ▼
[data-ui~="variant:solid"] { background: var(--vui-color); color: var(--vui-on-color); }
```

`data-ui` is a **space-separated token list**; `~=` matches one token. **Color is a CSS variable,
not part of the selector matrix**: VBase resolves the `color` prop to
`--vui-color: var(--color-<name>)` inline, so ANY color works — semantic (`primary`) or the full
Tailwind palette (`amber-600`) — while the CSS stays 4 static variant rules. `theme.css` uses
`theme(static)` so every `--color-*` variable ships (docs:
tailwindcss.com/docs/theme#generating-all-css-variables). Size/rounded/shadow stay enumerable →
plain `[data-ui~=]` token tables. Zero runtime CSS generation.

## Where the rules live

`src/styles/` (imported by `index.css`):

- `theme.css` — design tokens: `--color-primary`, `--color-*-surface`, `--text-md`, … The semantic
  layer Tailwind utilities read from.
- `variant.css` — ONE color-agnostic rule per variant (text / tonal / outlined / solid), reading
  `--vui-color` / `--vui-on-color`. Mixes (`color-mix(… currentColor 5%, transparent)`) replace the old
  per-color `/5` utilities. **This is the canonical color mechanism.**
- `size.css`, `rounded.css`, `shadow.css`, `status.css`, `layout.css`, `utilities.css`,
  `animate.css`, `keyframes.css`, `input.css`, `base.css` — the rest of the token → rule tables.

## How a component emits `data-ui`

`VBase` (`src/components/Base/Index.vue`) is the canonical emitter: it builds the token string
with `useDataUi` and sets `--vui-color`/`--vui-on-color` inline. Components that need the
variant/color/size system should **compose `VBase`** (Chip, Sheet, Progress do). Only two
helpers exist in `src/composables/useVui.ts`:

- `useDataUi(props)` → `"key:value key:value"` string for `:data-ui` (nullish values dropped).
- `useDataFilter(props)` → the same filtering but returns an object for `v-bind`.

> Don't add more filter helpers — these two cover both shapes.

## Adding / editing a variant or color

1. **New variant** → one rule in `variant.css` reading `--vui-color`/`--vui-on-color`. Never enumerate
   colors inside a variant rule.
2. **New semantic color** → add `--color-<name>` (+ `-surface`) in `theme.css`'s `@theme static`
   block. Palette colors need nothing — they already resolve via Tailwind's variables.
3. **New enumerable token** (size/rounded/…) → static `[data-ui~="…"]` rule in the matching
   `styles/*.css`, and make sure the prop key is in `VUI_UI_KEYS`.
4. Verify in `playground/` that the rule matches — the rule must exist in the shipped CSS, not be
   generated at runtime.

## The banned path (and the one sanctioned exception)

- ❌ **Runtime Tailwind on the render path.** `useGenerateTailwindcss` / `usePropsToTailwindCss`
  call Tailwind's `compile()` in the browser and mutate `document.head` via regex. Do **not** put
  this on any component's default render. It's kept only as a **parked sandbox experiment** (anh
  Cảnh's call) for a possible separate project.
- ✅ **Truly arbitrary values** that can't be enumerated (e.g. `width={137}`) → inline `style`,
  handled by `getBindData` (numeric `width`/`height` → `style`), not by injecting CSS rules.

## Component-local styles

Structural CSS that isn't a token goes in the SFC `<style>`:

```vue
<style>
@reference "../../styles/theme.css";
@layer base {
  .v-button {
    &.size-xs {
      @apply h-6 text-xs px-2;
    }
  }
}
</style>
```

Use `@reference` to the theme + `@apply` — keep it in `@layer base` so it composes with utilities.
