// import { Icon } from '@iconify/vue'
import type { App } from 'vue'

export default {
  install: (_app: App) => {
    const components = import.meta.glob('./runtime/components/**/*.vue', {
      eager: true,
    })

    Object.entries(components).forEach(([path, module]: any) => {
      const name = path.split('/')?.pop()?.split('.')?.shift()
      _app.component('K' + name, module.default)
    })

    // _app.component('Icon', Icon)
  },
}
