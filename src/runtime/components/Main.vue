<template>
  <main>
    <slot name="left-sidebar" />
    <slot />
    <slot name="right-sidebar" />
  </main>
</template>

<script lang="ts" setup>

</script>

<style>
@reference "../styles/main.css";

@layer base {
  main {
  }
}
</style>
