import type { App, Component, Plugin } from "vue";
import { defineComponent, h, inject, mergeProps } from "vue";
import { pascalCase } from "change-case";
import { mergeLeftProps } from "#vui/utils";
import { propsKey } from "#vui/utils/injection-keys";
import { options as defaultOptions, type VuiOptions } from "#vui/options";

// Eagerly load every component under runtime/components. Vite inlines these at build time,
// so the published library ships real modules (no virtual modules, no Nuxt auto-import).
const modules = import.meta.glob<{ default: Component }>("./runtime/components/**/*.vue", {
  eager: true,
});

/** `./runtime/components/Base/Button/Index.vue` -> `Base/Button` -> `VBaseButton`. */
function toComponentName(path: string): string {
  const rel = path
    .replace("./runtime/components/", "")
    .replace(/\/Index\.vue$/, "")
    .replace(/\.vue$/, "");
  return "V" + pascalCase(rel.replace(/\//g, " "));
}

/** Wrap a Base component with the defaults-merge layer -> the `V*` a user writes. */
function createDefaultsWrapper(base: Component, baseName: string): Component {
  const name = baseName.replace("Base", "");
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

      const baseName = toComponentName(path);
      // Register the raw component (VBase*) so internal templates resolve it.
      app.component(baseName, base);

      // For every Base/* component, also register the user-facing defaults wrapper (V*).
      if (baseName.startsWith("VBase") && baseName !== "VBase") {
        app.component(baseName.replace("Base", ""), createDefaultsWrapper(base, baseName));
      }
    }
  },
};

export default Vui;
export { defaultOptions as options };
export type { VuiOptions };
