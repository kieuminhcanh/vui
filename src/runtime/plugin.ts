import { vFetch } from './directives/fetch'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.directive('fetch', vFetch)
})
