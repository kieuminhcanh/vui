export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '../src/module',
  ],
  ssr: false,
  devtools: { enabled: false },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logos/fav.svg' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-12-07',
  eslint: {
    config: {
      stylistic: true,
    },
  },
})
