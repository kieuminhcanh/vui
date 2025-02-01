import { addComponentsDir, addImportsDir, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit'
import type { VuiConfig } from './runtime/types'
import { icons } from './runtime/utils/icons'

export default defineNuxtModule<VuiConfig>({
  meta: {
    name: 'vui',
    configKey: 'vui',
  },
  // Default configuration options of the Nuxt module
  defaults: {
    icons,
  },
  setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url)
    _nuxt.options.css.push(resolve('./runtime/styles/main.css'))
    _nuxt.options.alias['#vui'] = resolve('./runtime')
    _nuxt.options.appConfig.vui = _options

    addComponentsDir({ path: resolve('runtime/components'), prefix: 'k', watch: true })
    addImportsDir([
      resolve('runtime/composables'),
      resolve('runtime/utils'),
    ])

    addPlugin(resolve('./runtime/plugin'))
  },
})
