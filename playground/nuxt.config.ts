export default defineNuxtConfig({
  modules: [
    '../src/module',
    '@nuxt/icon',
    'nuxt-tailwindcss4',
  ],
  ssr: false,
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logos/fav.svg' },
      ],
    },
  },
  experimental: {
    appManifest: true,
  },
  compatibilityDate: '2024-12-07',
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          api: 'modern',
        },
      },
    },
  },
})
