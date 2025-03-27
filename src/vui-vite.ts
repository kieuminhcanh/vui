import { writeFileSync } from 'fs'
import { createResolver } from '@nuxt/kit'
import type { Plugin } from 'vite'

export default function vui(): Plugin[] {
  const virtualModuleId = 'virtual:vui'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  const { resolve } = createResolver(import.meta.url)
  const root = resolve('./runtime')

  const components: Record<string, string[]> = {}

  return [{
    name: '@vui/helpers',
    enforce: 'post',
    resolveId(id) {
      if (id === virtualModuleId) {
        const types = Object.keys(components).map(name => `${name}Props`)
        const componentList = Object.keys(components).reduce((items, name) => ({ ...items, [name]: `${name}Props` }), {})
        let content = `import type { ${types.join(', ')} } from '#vui/types'\n\n`
        content += `export interface VuiComponentList extends Record<string, any> ${JSON.stringify(componentList, null, 2).replaceAll(/["',]/g, '')}\n\n`
        content += `export type ComponentName = keyof VuiComponentList\n`
        content += `export const componentPropKeys = ${JSON.stringify(components)}`
        writeFileSync(resolve(root, 'types', 'components.d.ts'), content)
        writeFileSync(resolve(root, 'ui', 'props.ts'), `export default ${JSON.stringify(components, null, 2)}`)
        console.log('[VUI] Generating src/runtime/types/components.d.ts')
        console.log('[VUI] Generating src/runtime/ui/props.ts')
        return resolvedVirtualModuleId
      }
    },
    transform(code, id) {
      if (id.match(/src\/runtime\/components\/.*.vue/)) {
        const regex = /props:.*(?<props>\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{[^}{]*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})/g
        let matches = code.matchAll(regex).next().value?.groups?.props
        if (!matches) return
        const regexComplicatedProps = /(.*):.*(?<props>\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{(?:(\{[^}{]*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})|[^}{])*\})/g
        matches = matches.replace(regexComplicatedProps, '$1: false')
        const props = [...matches.matchAll(/^\s*([a-zA-Z0-9_-]+)\s*:/gm)].map(([, prop]) => prop)
        const index = id.lastIndexOf('components/')
        const componentName = id.substring(index + 11, id.length - 4)
        const name = componentName.replace(/\/[I|i]ndex/, '').replace(/\//g, '')
        components[name] = props
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        return `export const resolvedVirtualModuleId = ${resolvedVirtualModuleId}`
      }
    },
  }]
}
