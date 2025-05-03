import type { Plugin } from 'vite'
import { initializeVirtualComponent } from './helpers'
import type { VuiOptions } from '#vui/types'

export function vui(_options: VuiOptions): Plugin[] {
  return [
    {
      name: 'vite-plugin-vui',
      enforce: 'pre',
      resolveId(id) {
        if (id.startsWith(`virtual:vui-components-`)) {
          return '\0' + id
        }
        if (id.startsWith(`virtual:styles`)) {
          return '\0' + id
        }
      },
      load(id) {
        if (id.startsWith(`\0virtual:vui-components-`)) {
          const componentName = id.split('-').pop()
          return initializeVirtualComponent(componentName)
        }
      },
    },
  ]
}
