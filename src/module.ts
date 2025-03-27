import { writeFileSync, readFileSync } from 'fs'
import { addComponentsDir, addImportsDir, addPlugin, addTemplate, createResolver, defineNuxtModule, addVitePlugin } from '@nuxt/kit'
import { iconAliases } from './runtime/utils/icons'
import { defaults } from './runtime/ui/defaults'
import type { VuiOptions } from './runtime/types/vui'
import { exportBaseKeys } from './runtime/utils/templates'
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

    addVitePlugin(vuiVite())

    addTemplate({
      filename: 'vui.components.ts',
      getContents: async ({ app }) => {
        const templateContent = readFileSync(resolve(root, 'utils', 'templates', 'components.ts'), 'utf-8')
        const components = app.components.filter(component => component.filePath.startsWith(root))

        const keys = await exportBaseKeys(...components.map(component => component.filePath))

        const componentNames = components.map(component => component.pascalName.substring(1))
        const componentProps = componentNames.reduce((items, name) => ({ ...items, [name]: `${name}Props` }), {})
        const componentsKeys = componentNames.reduce((items, name) => ({ ...items, [name]: keys[`${name}Props`] || [] }), {})
        const content = templateContent.replace('/** TYPE-IMPORTS */', componentNames.map(name => `${name}Props`).join(', '))
          .replace('{ /** COMPONENTS-PROPS */ }', JSON.stringify(componentProps, null, 2).replaceAll('"', '').replaceAll(',', ''))
          .replace('{ /** COMPONENTS-KEYS */ }', JSON.stringify(componentsKeys, null, 2))

        writeFileSync(resolve(root, 'composables', 'components.ts'), content, {})
        return content
      },
    })
    addPlugin(resolve(root, 'plugin'))
  },
})
