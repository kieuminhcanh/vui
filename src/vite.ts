import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

/**
 * Vite plugin for VUI. Registers the `#vui/*` path aliases so the shipped
 * `.vue` source resolves without any user-side config. Add it next to
 * `@vitejs/plugin-vue`:
 *
 * ```ts
 * import vue from '@vitejs/plugin-vue'
 * import vui from 'vui/vite'
 *
 * export default defineConfig({ plugins: [vue(), vui()] })
 * ```
 */
export function vui(): Plugin {
  return {
    name: "vite-plugin-vui",
    config() {
      return {
        resolve: {
          alias: {
            "#vui/components": `${root}/components/Base`,
            "#vui/composables": `${root}/composables`,
            "#vui/directives": `${root}/directives`,
            "#vui/utils": `${root}/utils`,
            "#vui/types": `${root}/types`,
            "#vui": root,
          },
        },
      };
    },
  };
}

export default vui;
