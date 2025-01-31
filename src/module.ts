import { addComponentsDir, addImportsDir, addPlugin, addTypeTemplate, createResolver, defineNuxtModule } from '@nuxt/kit'

export default defineNuxtModule({
  meta: {
    name: 'vui',
    configKey: 'vui',
  },
  // Default configuration options of the Nuxt module
  defaults: {},
  setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url)
    // _nuxt.options.css.push(resolve('./runtime/styles/main.scss'))
    _nuxt.options.css.push(resolve('./runtime/styles/main.css'))
    _nuxt.options.alias['vui/types'] = '../src/runtime/types'

    addComponentsDir({ path: resolve('runtime/components'), prefix: 'k', watch: true })
    addImportsDir([
      resolve('runtime/composables'),
      resolve('runtime/utils'),
    ])

    // Do not add the extension since the `.ts` will be transpiled to `.mjs` after `npm run prepack`
    addPlugin(resolve('./runtime/plugin'))

    addTypeTemplate({ filename: 'vui.d.ts', src: resolve('runtime/types/index.d.ts') })
  },
})
