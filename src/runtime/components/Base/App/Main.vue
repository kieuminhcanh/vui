<template>
  <main class="v-app-main">
    <slot />
  </main>
</template>

<script lang="ts" setup>

</script>

<style>
@reference "../../../styles/index.css";
@layer base{
  .app-main{

    @apply flex;
    >.main{
      @apply grow
    }
  }

}
</style>
