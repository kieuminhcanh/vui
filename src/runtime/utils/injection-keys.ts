import type { InjectionKey } from "vue";

/**
 * Inherited-props injection keys, keyed by component option name (name without
 * `V`/`Base`, e.g. `Button`). A parent may `provide(propsKey('Button'), {...})`
 * to push defaults into descendant `VButton`s; the defaults wrapper injects it.
 *
 * Keys are created on demand and cached, so a component only pays for a key when
 * it (or an ancestor) actually uses inherited props.
 */
const keys = new Map<string, InjectionKey<Record<string, unknown>>>();

export function propsKey(name: string): InjectionKey<Record<string, unknown>> {
  let key = keys.get(name);
  if (!key) {
    key = Symbol(`${name}Props`);
    keys.set(name, key);
  }
  return key;
}

/** Backwards-compatible named key used by `Navbar` to feed `VButton` defaults. */
export const ButtonPropsKey = propsKey("Button");
