import type { Plugin } from 'vite'
import { defu } from 'defu'
import { capitalCase } from 'change-case'
import type { ComponentName, VuiComponents } from '../runtime/types'
import type { VuiOptions } from './options'

export function vui(options: VuiOptions): Plugin[] {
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
          return loadVirtualComponent(componentName, options)
        }
      },
    },

  ]
}

function getDefaultProps(defaults?: Partial<VuiComponents>, componentName?: ComponentName): VuiComponents[ComponentName] {
  if (!defaults || !componentName) {
    return {}
  }

  return defu(defaults[componentName] || {}, defaults.Base || {})
}

function loadVirtualComponent(componentName?: string, options: VuiOptions = {}) {
  if (!componentName) {
    throw new Error('Component name not found')
  }
  const defaults = getDefaultProps(options.defaults, componentName as ComponentName)
  console.log(defaults)

  return `
import { defineAsyncComponent, defineComponent, h } from 'vue'
import { defu } from 'defu'

export const V${componentName} = defineAsyncComponent(() => import('#vui/components/Base/${capitalCase(componentName, { delimiter: '/' })}')
  .then(m => defineComponent({
    props: m.default.props,
    setup(props, { attrs, slots }) {
      return () => h(m.default, defu(attrs, props, ${JSON.stringify(defaults)}), slots)
    },
  })),
)`
}
