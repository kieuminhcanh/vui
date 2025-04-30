import type { Plugin } from 'vite'
import { capitalCase } from 'change-case'
import type { VuiOptions } from '#vui/types'

export function vui(_options: VuiOptions): Plugin[] {
  // const { resolve } = createResolver(import.meta.url)
  // const root = resolve('../runtime')

  return [
    {
      name: 'vite-plugin-vui',
      enforce: 'pre',
      // config(config, env) {
      //   console.log({ config, env, options })
      // },
      resolveId(id) {
        if (id.startsWith(`virtual:vui-components-`)) {
          return '\0' + id
        }
      },
      load(id) {
        if (id.startsWith(`\0virtual:vui-components-`)) {
          const componentName = id.split('-').pop()
          return loadVirtualComponent(componentName)
        }
      },
    },
  ]
}

function loadVirtualComponent(componentName?: string) {
  if (!componentName) {
    throw new Error('Component name not found')
  }

  return `
import { defineAsyncComponent, defineComponent, h, mergeProps, inject } from 'vue'
import { mergeLeftProps } from '#vui/utils'

export const V${componentName} = defineAsyncComponent(() => import('#vui/components/Base/${capitalCase(componentName, { delimiter: '/' })}')
  .then(m => defineComponent({
    props: m.default.props,
    setup(props, { attrs, slots }) {
      const options = inject('vui:options', {})
      const defaults = mergeProps(options?.defaults?.Base||{}, options?.defaults['${componentName}'] || {})
      return () => h(m.default, mergeLeftProps(mergeProps(attrs, props), defaults), slots)
    },
  })),
)`
}
