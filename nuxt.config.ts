// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon', '@vueuse/nuxt'],
  ssr: false,
  experimental: {
    appManifest: true,
  },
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
    // cssPath: ['~/assets/css/tailwind.css', { injectPosition: 'first' }],
    cssPath: false,
    configPath: 'tailwind.config',
    exposeConfig: {
      level: 2,
    },
    config: {},
    viewer: true,
    quiet: true,
  },
})
