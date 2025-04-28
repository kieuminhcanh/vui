<template>
  <VLayout class="v-app">
    <slot />
  </VLayout>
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
