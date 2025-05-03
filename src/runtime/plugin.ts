export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.provide('vui:options', nuxt.$config.public.vui || {})
})
