import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'VUI',
  description: 'A Powerful Vue UI Framework base on Tailwindcss 4',
  themeConfig: {
    sidebar: [
      { text: 'Introduction' },
      { text: 'Components', collapsed: true, items: [
        { text: 'Button', link: '/components/button' },
      ] },
    ],
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          api: 'modern',
        },
      },
    },
    plugins: [
      tailwindcss() as any,
    ],
  },
})
