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
    const root = resolve('./runtime')

    _nuxt.options.alias['#vui'] = root
    _nuxt.options.css.push(resolve(root, 'styles', 'index.css'))
    _nuxt.options.appConfig.vui = _options

    addComponentsDir({ path: resolve(root, 'components'), prefix: 'k', watch: true })
    addImportsDir([
      resolve(root, 'composables'),
      resolve(root, 'utils'),
    ])

    addPlugin(resolve(root, 'plugin'))
  },
})
