// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress'
import Vui from '../../../src/plugin'
import Layout from './Layout.vue'
import './style.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.use(Vui)

    const components = import.meta.glob('./components/**/*.vue', {
      eager: true,
    })

    Object.entries(components).forEach(([path, module]: any) => {
      const name = path.split('/')?.pop()?.split('.')?.shift()
      app.component(name, module.default)
    })
  },
} satisfies Theme
