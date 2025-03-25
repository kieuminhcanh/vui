import { useChangeCase } from '@vueuse/integrations/useChangeCase'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin({
  setup() {
    const componentFiles = import.meta.glob('../../src/runtime/components/**/*.vue', { eager: true, import: 'default' })

    const components = Object.entries(componentFiles).reduce((items, [path, component]: any) => {
      const index = path.lastIndexOf('/components/')
      const fileName = path.slice(index + 12, -4).replace(/\/[I|i]ndex\b/, '-')
      const name = useChangeCase(fileName, 'pascalCase').value
      const props = Object.entries(component?.props || {}).reduce((items, [name, prop]: any) => ({ ...items, [name]: prop.default }), {} as Record<string, any>)

      return { ...items, [name]: props }
    }, {} as Record<string, any>)
    console.log(components)
  },
})
