<template>
  <Sheet class="navbar" v-bind="$attrs">
    <slot />
  </Sheet>  
</template>

<script lang="ts" setup>
import Sheet from './Sheet.vue'

import

</script>

<style>
@reference "../styles/main.css";

@layer base {
  .navbar {
    @apply flex items-center justify-between
  }
}
</style>
