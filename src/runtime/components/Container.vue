<template>
  <div class="k-container">
    <slot />
  </div>
</template>

<script lang="ts" setup>

</script>

<style>
  @import "../styles/main.css" theme(reference);

  @layer base {
    .k-container {
      @apply container mx-auto;
    }
  }
</style>
