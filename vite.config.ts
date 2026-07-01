import { defineConfig } from "vite-plus";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import vui from "./src/vite";

export default defineConfig({
  root: "playground",
  server: { port: 1111, strictPort: true },
  plugins: [vue(), tailwindcss(), vui()],
});
