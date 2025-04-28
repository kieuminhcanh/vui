<template>
  <VBaseLayout class="v-app">
    <slot />
  </VBaseLayout>
</template>

<script lang="ts" setup>

</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-app {
      @apply grid h-screen;
    }

  }
</style>
