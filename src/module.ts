import { addComponentsDir, addImportsDir, addPlugin, createResolver, defineNuxtModule, addVitePlugin, installModule } from '@nuxt/kit'
import tailwindcss from '@tailwindcss/vite'
import { defaults } from './runtime/ui/defaults'
import type { VuiOptions } from './runtime/ui'
import vuiVite from './vui-vite'
import { icons } from './runtime/ui/icons'

export default defineNuxtModule<VuiOptions>({
  meta: {
    name: 'vui',
    configKey: 'vui',
  },
  defaults: {
    options: defaults,
    icons: icons,
  },
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const root = resolve('./runtime')

    nuxt.options.alias['#vui'] = root
    nuxt.options.css.push(resolve(root, 'styles', 'index.css'))

    nuxt.options.appConfig.vui = options as any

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
