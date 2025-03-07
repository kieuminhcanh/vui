import { writeFileSync, readFileSync } from 'fs'
import { addComponentsDir, addImportsDir, addPlugin, addTemplate, createResolver, defineNuxtModule } from '@nuxt/kit'
import { iconAliases } from './runtime/utils/icons'
import { defaults } from './runtime/ui/defaults'
import type { VuiOptions } from './runtime/types/vui'
import { exportBaseKeys } from './runtime/utils/templates'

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
      resolve(root, 'directives'),
      resolve(root, 'utils'),
    ])

    addTemplate({
      filename: 'vui.components.ts',
      getContents: async ({ app }) => {
        const templateContent = readFileSync(resolve(root, 'utils', 'templates', 'components.ts'), 'utf-8')
        const components = app.components.filter(component => component.filePath.startsWith(root))

        const keys = await exportBaseKeys(resolve(root, 'types', 'base.d.ts'), ...components.map(component => component.filePath))

        const componentNames = components.map(component => component.pascalName.substring(1))
        const componentProps = componentNames.reduce((items, name) => ({ ...items, [name]: `${name}Props` }), {})
        const componentsKeys = componentNames.reduce((items, name) => ({ ...items, [name]: keys[`${name}Props`] || [] }), {})
        const content = templateContent.replace('/** TYPE-IMPORTS */', componentNames.map(name => `${name}Props`).join(', '))
          .replace('{ /** COMPONENTS-PROPS */ }', JSON.stringify(componentProps, null, 2).replaceAll('"', '').replaceAll(',', ''))
          .replace('{ /** COMPONENTS-KEYS */ }', JSON.stringify(componentsKeys, null, 2))

        writeFileSync(resolve(root, 'composables', 'components.ts'), content)
        return content
      },
    })

    // _nuxt.hook('prepare:types', async () => {
    //   const filePath = resolve(root, 'types', 'components.d.ts')
    //   try {
    //     const files = await promises.readdir(resolve(root, 'components'), { recursive: true })
    //     const components = files.filter(file => file.endsWith('.vue'))
    //       .map(file => file.replace('\\Index', '').replace('.vue', '').replace('\\', ''))
    //       .concat('Base')
    //       .reduce((items, name: string) => ({ ...items, [name]: `${name}Props` }), {} as Record<string, any>)

    //     const baseContent = readFileSync(resolve(root, 'ui', 'templates', 'components.d.ts'), 'utf-8')
    //     const importsContent = Object.values(components).join(', ')
    //     const componentsContent = JSON.stringify(components, null, 2).replaceAll('"', '').replaceAll(',', '')

    //     writeFileSync(filePath, baseContent.replace('/** IMPORTS */', importsContent).replace('{ /** CONTENT */ }', componentsContent))
    //     console.log(`Components generated: ${filePath}:`)
    //   }
    //   catch (error) {
    //     console.error(`Error when trying to generate components types: ${filePath}:`, error)
    //   }
    // })
    addPlugin(resolve(root, 'plugin'))
  },
})
