import type { Plugin } from 'vite'
import { capitalCase } from 'change-case'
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

export function initializeVirtualComponent(componentName?: string) {
  if (!componentName) {
    throw new Error('Component name not found')
  }
  const filename = componentName?.match(/[A-Z]/g)?.length === 1 ? `${componentName}/Index` : capitalCase(componentName || '', { delimiter: '/' })

  /**
   * Options 1: Use defineAsyncComponent to load the component on demand
   */
  //   return `
  // import { defineAsyncComponent, defineComponent, h, mergeProps, inject } from 'vue'
  // import { mergeLeftProps } from '#vui/utils'

  // export const V${componentName} = defineAsyncComponent(() => import('#vui/components/Base/${filename}.vue')
  //   .then(m => defineComponent({
  //     props: m.default.props,
  //     setup(props, { attrs, slots }) {
  //       const options = inject('vui:options', {})
  //       const propsDefaults = !m.default?.props? {} : Object.keys(m.default?.props).reduce((acc, key) => {
  //         acc[key] = m.default.props[key].default
  //         return acc
  //       }, {})
  //       const defaults = mergeProps(attrs|| {}, options?.defaults?.Base||{}, options?.defaults['${componentName}'] || {}, propsDefaults)

  //       return () => h(m.default, mergeLeftProps(props, defaults, {name: 'V${componentName}'}), slots)
  //     },
  //   })),
  // )`

  /**
   * Options 2: Import the component directly and use it as a wrapper
   */

  // Use
  // const virtualComponent = initializeVirtualComponent(componentName)
  // const { descriptor } = parse(virtualComponent)
  // const compile = compileScript(descriptor, { id })
  // return compile.content

  return `
    import { defineComponent, h, mergeProps, inject } from 'vue'
    import { mergeLeftProps } from '#vui/utils'
    import VBase${componentName} from '#vui/components/Base/${filename}.vue'
    import { ${componentName}PropsKey } from '#vui/utils/injection-keys'


    export const V${componentName} = defineComponent({
        name: 'V${componentName}',
        props: VBase${componentName}.props,
        setup(props, { attrs, slots }) {
          const options = inject('vui:options', {})          
          const inhertedProps = inject(${componentName}PropsKey, {})
          const defaults = mergeProps(attrs||{},options?.defaults?.Base||{}, options?.defaults['${componentName}'] || {}, inhertedProps)          
          
          return () => h(VBase${componentName}, mergeLeftProps(props, defaults), slots)
        },
    })
  `
}
