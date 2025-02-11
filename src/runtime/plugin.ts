import { reactive } from 'vue'
// import { createResolver } from '@nuxt/kit'
import { defineNuxtPlugin } from '#app'
import {  useVuiLayoutProvider, VUI_APP_LAYOUT_ITEMS } from '#vui/composables'

export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.provide(VUI_APP_LAYOUT_ITEMS, useVuiLayoutProvider())  
})
