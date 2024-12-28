export default defineNuxtConfig({
  modules: [
    '../src/module',
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
  ],
  ssr: false,
  devtools: { enabled: true },
  experimental: {
    appManifest: true,
  },
  compatibilityDate: '2024-12-07',
  vite: {
    css: {
      preprocessorOptions: {
        sass: {
          api: 'modern',
        },
        scss: {
          api: 'modern',
        },
      },
    },
  },
  tailwindcss: {
    configPath: '../tailwind.config',
  },
})
