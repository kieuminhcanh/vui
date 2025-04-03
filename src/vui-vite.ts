import { writeFileSync, readFileSync, existsSync } from 'fs'
import { createResolver } from '@nuxt/kit'
import type { Plugin } from 'vite'

export default function vui(): Plugin[] {
  // const virtualModuleId = 'virtual:vui'
  // const resolvedVirtualModuleId = '\0' + virtualModuleId

  const { resolve } = createResolver(import.meta.url)
  const root = resolve('./runtime', 'ui', 'props')
  // const components: Record<string, string[]> = {}
  return [{
    name: '@vui/helpers',
    apply: 'serve',
    enforce: 'post',
    // resolveId(id) {
    //   if (id === virtualModuleId) {
    //     console.log('resolving', id)
    //     return resolvedVirtualModuleId
    //   }
    // },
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
        // components[name] = props
        try {
          writeFileSync(resolve(root, name + '.ts'), `export const ${name} = ${JSON.stringify(props, null, 2)}`)
          const propsPath = resolve(root, 'index.ts')
          const propsIndex = existsSync(propsPath) ? readFileSync(propsPath, { encoding: 'utf-8' }) : ''
          if (!propsIndex.match(new RegExp(`'./${name}'`))) {
            writeFileSync(propsPath, `export * from './${name}'\n${propsIndex}`, 'utf-8')
          }
        }
        catch {
          // Handle any errors that may occur during file writing
        }
      }
    },
    // load(id) {
    //   if (id === resolvedVirtualModuleId) {
    //     console.log('loading', id)
    //     return `export default ${JSON.stringify(components)}`
    //   }
    // },
  }]
}
