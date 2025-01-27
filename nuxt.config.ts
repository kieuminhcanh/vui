// import tailwindcss from '@tailwindcss/vite'
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/icon', '@vueuse/nuxt', 'nuxt-tailwindcss4'],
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
  },
  // vite: {
  //   plugins: [tailwindcss()],
  // },
})
