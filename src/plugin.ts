// import { Icon } from '@iconify/vue'
import type { App } from 'vue'
import type { VuiOptions } from '#vui/types'

export default {
  install: (app: App, options: VuiOptions) => {
    app.provide(VuiConfigsSymbol, options)
  },
}
