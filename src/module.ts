import { writeFileSync, readFileSync, promises } from 'fs'
import { addComponentsDir, addImportsDir, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit'
import { iconAliases } from './runtime/utils/icons'
import { defaults } from './runtime/ui/defaults'
import type { VuiOptions } from './runtime/types/vui'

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
  setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const root = resolve('./runtime')

    _nuxt.options.alias['#vui'] = root
    _nuxt.options.css.push(resolve(root, 'styles', 'index.css'))

    _nuxt.options.appConfig.vui = _options

    addComponentsDir({ path: resolve(root, 'components'), prefix: 'v', watch: true })
    addImportsDir([
      resolve(root, 'composables'),
      resolve(root, 'utils'),
    ])

    _nuxt.hook('prepare:types', async () => {
      const filePath = resolve(root, 'types', 'components.d.ts')
      try {
        const files = await promises.readdir(resolve(root, 'components'), { recursive: true })
        const components = files.filter(file => file.endsWith('.vue'))
          .map(file => file.replace('\\Index', '').replace('.vue', '').replace('\\', ''))
          .concat('Base')
          .reduce((items, name: string) => ({ ...items, [name]: `${name}Props` }), {} as Record<string, any>)

        const baseContent = readFileSync(resolve(root, 'ui', 'templates', 'components.d.ts'), 'utf-8')
        const importsContent = Object.values(components).join(', ')
        const componentsContent = JSON.stringify(components, null, 2).replaceAll('"', '').replaceAll(',', '')
        // const componentsContent = JSON.stringify(components, (key, value) => {
        //   if (typeof value === 'string') {
        //     return `PropsWithDefaults<${value}>`
        //   }
        //   return value
        // }, 2).replaceAll('"', '').replaceAll(',', '')

        writeFileSync(filePath, baseContent.replace('/** IMPORTS */', importsContent).replace('{ /** CONTENT */ }', componentsContent))
        console.log(`Components generated: ${filePath}:`)
      }
      catch (error) {
        console.error(`Error when trying to generate components types: ${filePath}:`, error)
      }
    })
    addPlugin(resolve(root, 'plugin'))
  },
})
