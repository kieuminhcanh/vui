import { reactive } from 'vue'
import { defineNuxtPlugin } from '#app'
import { VUI_APP } from '#vui/composables/useVui'

export default defineNuxtPlugin((_nuxt) => {
  _nuxt.vueApp.provide(VUI_APP, reactive({
    header: true,
    sidebar: true,
    footer: true,
  }))
})
