<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VRadioGroup v-model="radio" :items="['one', 'two', 'three']" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const radio = defineModel<string>({ default: 'one' })
</script>
