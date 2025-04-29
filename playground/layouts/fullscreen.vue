<template>
  <slot />
</template>

<script lang="ts" setup>
useHead({
  htmlAttrs: {
    class: 'h-screen w-screen overflow-hidden',
  },
  bodyAttrs: {
    class: 'h-screen w-screen overflow-hidden',
  },
})
</script>

<style>
  @reference "tailwindcss";

  #__nuxt,
  #app {
    @apply w-full h-full overflow-hidden;
  }
</style>
