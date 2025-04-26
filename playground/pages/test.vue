<template>
  <div class="h-screen w-screen">
    <div class="container mx-auto">
      <div class="flex items-center space-x-4">
        <VButton>Default button with default settings</VButton>
        <VBaseButton>Base button with default settings</VBaseButton>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
