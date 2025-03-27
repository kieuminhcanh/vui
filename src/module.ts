import { addComponentsDir, addImportsDir, addPlugin, createResolver, defineNuxtModule, addVitePlugin, installModule } from '@nuxt/kit'
import tailwindcss from '@tailwindcss/vite'
import { iconAliases } from './runtime/utils/icons'
import { defaults } from './runtime/ui/defaults'
import type { VuiOptions } from './runtime/types/vui'
import vuiVite from './vui-vite'

export default defineNuxtModule<VuiOptions>({
  meta: {
    name: 'vui',
    configKey: 'vui',
  },
  defaults: {
    options: defaults,
    icons: {
      provider: 'mdi',
      items: iconAliases,
    },
  },
  async setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const root = resolve('./runtime')

    _nuxt.options.alias['#vui'] = root
    _nuxt.options.css.push(resolve(root, 'styles', 'index.css'))

    _nuxt.options.appConfig.vui = _options as any

    addComponentsDir({ path: resolve(root, 'components'), prefix: 'v', watch: true })
    addImportsDir([
      resolve(root, 'composables'),
      resolve(root, 'directives'),
      resolve(root, 'utils'),
    ])

    await installModule('@vueuse/nuxt')

    addVitePlugin(tailwindcss())
    addVitePlugin(vuiVite())

    addPlugin(resolve(root, 'plugin'))
  },
  hooks: {
    'vite:extendConfig': (config) => {
      config.css = {
        preprocessorOptions: {
          scss: {
            quietDeps: true,
            api: 'modern',
          },
        },
      }
    },
  },
})
