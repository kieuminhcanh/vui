import type { App, Component, Plugin } from "vue";
import { defineComponent, h, inject, mergeProps } from "vue";
import { pascalCase } from "change-case";
import { mergeLeftProps } from "#vui/utils";
import { propsKey } from "#vui/utils/injection-keys";
import { options as defaultOptions, type VuiOptions } from "#vui/options";

// Eagerly load every component under components/. Vite inlines these at build time,
// so the published library ships real modules (no virtual modules, no Nuxt auto-import).
const modules = import.meta.glob<{ default: Component }>("./components/**/*.vue", {
  eager: true,
});

/** `./components/Base/Button/Index.vue` -> `Base/Button` -> `VBaseButton`. */
function toComponentName(path: string): string {
  const rel = path
    .replace("./components/", "")
    .replace(/\/Index\.vue$/, "")
    .replace(/\.vue$/, "");
  return "V" + pascalCase(rel.replace(/\//g, " "));
}

/** Wrap a component with the defaults-merge layer -> the `V*` a user writes. */
function createDefaultsWrapper(base: Component, name: string): Component {
  const optionKey = name.replace(/^V/, "");

  return defineComponent({
    name,
    // @ts-expect-error runtime access to the compiled component's props
    props: base.props,
    setup(props, { attrs, slots }) {
      const options = inject<VuiOptions>("vui:options", {});
      const inherited = inject(propsKey(optionKey), {});
      const defs = (options?.defaults ?? {}) as Record<string, Record<string, unknown>>;
      const defaults = mergeProps(
        attrs || {},
        defs.Base || {},
        defs[optionKey] || {},
        inherited || {},
      );
      return () => h(base, mergeLeftProps(props, defaults), slots);
    },
  });
}

export const Vui: Plugin = {
  install(app: App, userOptions: VuiOptions = {}) {
    const options = mergeProps(defaultOptions, userOptions) as VuiOptions;
    app.provide("vui:options", options);

    for (const [path, mod] of Object.entries(modules)) {
      const base = mod.default;
      if (!base) continue;

      const name = toComponentName(path);

      // Primitives live under components/Base/* -> registered as VBase* for internal templates.
      // The primitive VBase itself has no user-facing wrapper.
      if (path.includes("/Base/") || name === "VBase") {
        app.component(name, base);
        if (name !== "VBase") {
          app.component(
            name.replace("Base", ""),
            createDefaultsWrapper(base, name.replace("Base", "")),
          );
        }
        continue;
      }

      // Leaf components (components/*) are one layer: the defaults-wrapped V* only.
      app.component(name, createDefaultsWrapper(base, name));
    }
  },
};

export default Vui;
export { defaultOptions as options };
export type { VuiOptions };
