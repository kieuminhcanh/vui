export default defineNuxtConfig({
  modules: [
    '@vueuse/nuxt',    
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
})
