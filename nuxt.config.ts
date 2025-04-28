export default defineNuxtConfig({
  modules: [
    '@vue-macros/nuxt',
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
    resolve: {
      extensions: ['.vue'],
    },
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
})
