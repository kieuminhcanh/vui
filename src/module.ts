import { addComponentsDir, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit'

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

    addComponentsDir({ path: resolve('runtime/components'), prefix: 'k', watch: true })

    // Do not add the extension since the `.ts` will be transpiled to `.mjs` after `npm run prepack`
    addPlugin(resolve('./runtime/plugin'))

    _nuxt.hook('prepare:types', ({ references }) => {
      references.push({ path: resolve('runtime/types/index.d.ts') }) // Add your type references here
    })
  },
})
