
export default defineNuxtConfig({
  modules: [
    '@vueuse/nuxt',
    '@nuxt/eslint',
  ],
  ssr: false,
  devtools: { enabled: false },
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
  eslint: {
    config: {
      stylistic: true,
    },
  },
})
