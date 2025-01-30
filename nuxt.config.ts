import tailwindcss from '@tailwindcss/vite'
// import tailwindcss from '@tailwindcss/vite'
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@nuxt/eslint',
  ],
  ssr: false,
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
      tailwindcss(),
    ],
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  // vite: {
  //   plugins: [tailwindcss()],
  // },
})
