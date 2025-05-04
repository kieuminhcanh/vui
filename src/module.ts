import { addComponentsDir, addImportsDir, addPlugin, createResolver, defineNuxtModule, addVitePlugin, installModule } from '@nuxt/kit'
import tailwindcss from '@tailwindcss/vite'
import { defu } from 'defu'
import { createComponentsTypes, createDefaultsComponentsTypes as createDefaultsComponents, createVirtualComponentsTypes, vui } from './vui'
import { options, type VuiOptions } from './runtime/options'

export default defineNuxtModule<VuiOptions>({
  meta: {
    name: 'vui',
    configKey: 'vui',
  },
  defaults: options,
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const root = resolve('./runtime')

    nuxt.options.alias['#vui'] = root
    nuxt.options.alias['#vui/components'] = root + '/components/Base'
    nuxt.options.alias['#vui/composables'] = root + '/composables'
    nuxt.options.alias['#vui/directives'] = root + '/directives'
    nuxt.options.alias['#vui/utils'] = root + '/utils'
    nuxt.options.alias['#vui/types'] = root + '/types'

    nuxt.options.css.push(resolve(root, 'styles', 'index.css'))

    nuxt.options.runtimeConfig.public.vui = defu(nuxt.options.runtimeConfig.public.vui || {}, options)
    addPlugin(resolve(root, 'plugin'))

    addComponentsDir({ path: resolve(root, 'components'), prefix: 'v', watch: true })
    addImportsDir([
      resolve(root, 'composables'),
      resolve(root, 'directives'),
      resolve(root, 'utils'),
    ])

    await installModule('@vueuse/nuxt')

    addVitePlugin(tailwindcss())
    addVitePlugin(vui(options))

    let isGenerated = false
    nuxt.hook('components:extend', (components) => {
      if (isGenerated) return

      const { resolve } = createResolver(import.meta.url)
      const root = resolve('./runtime')

      const vuiComponents = components.filter(component => component.filePath.includes('/src/runtime/components/Base/'))

      createDefaultsComponents(vuiComponents).forEach(component => components.push(component))
      createComponentsTypes(vuiComponents, root)
      createVirtualComponentsTypes(vuiComponents, root)
      isGenerated = true
    })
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
    // 'components:extend': (components) => {
    //   const { resolve } = createResolver(import.meta.url)
    //   const root = resolve('./runtime')

    //   const vuiComponents = components.filter(component => component.filePath.includes('/src/runtime/components/Base/'))

    //   createDefaultsComponents(vuiComponents).forEach(component => components.push(component))
    //   createComponentsTypes(vuiComponents, root)
    //   createVirtualComponentsTypes(vuiComponents, root)
    // },
  },
})
