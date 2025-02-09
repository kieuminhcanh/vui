import { reactive } from 'vue'
// import { createResolver } from '@nuxt/kit'
import { defineNuxtPlugin } from '#app'
import { VUI_APP } from '#vui/composables'

export default defineNuxtPlugin((_nuxt) => {
  _nuxt.vueApp.provide(VUI_APP, reactive({
    header: true,
    sidebar: true,
    footer: true,
  }))

  // const { resolve } = createResolver(import.meta.url)
  // const root = resolve('./components')

  // const components = import.meta.glob(resolve(root, '**/*.vue'), { eager: true })
  // console.log(Object.keys(components))
})
