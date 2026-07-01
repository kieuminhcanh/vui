import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import { Vui } from "../src";
import App from "./App.vue";
import "../src/runtime/styles/index.css";

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: "/", component: App }],
});

createApp(App).use(router).use(Vui).mount("#app");
