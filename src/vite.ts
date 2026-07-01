import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const runtime = fileURLToPath(new URL("./runtime", import.meta.url));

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
            "#vui/components": `${runtime}/components/Base`,
            "#vui/composables": `${runtime}/composables`,
            "#vui/directives": `${runtime}/directives`,
            "#vui/utils": `${runtime}/utils`,
            "#vui/types": `${runtime}/types`,
            "#vui": runtime,
          },
        },
      };
    },
  };
}

export default vui;
