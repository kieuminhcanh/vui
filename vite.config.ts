import { defineConfig } from "vite-plus";
import vue from "@vitejs/plugin-vue";
import VueRouter from "vue-router/vite";
import tailwindcss from "@tailwindcss/vite";
import vui from "./src/vite";

export default defineConfig({
  root: "playground",
  server: { port: 1111, strictPort: true },
  plugins: [
    // File-based routing: playground/pages/*.vue -> routes (docs: router.vuejs.org/file-based-routing)
    VueRouter({
      routesFolder: "playground/pages",
      dts: "playground/typed-router.d.ts",
    }),
    // Vue must be placed after VueRouter()
    vue(),
    tailwindcss(),
    vui(),
  ],
});
