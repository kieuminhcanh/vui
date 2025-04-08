<template>
  <div class="container ">
    <div class="h-500 bg-amber-100 space-x-5 p-5">
      <VSlider v-model="value" :min="0" :max="200" :step="5" />
      <p>Slider Value: {{ value }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const value = ref(20)
</script>
