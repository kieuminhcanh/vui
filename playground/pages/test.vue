<template>
  <div class="container ">
    <div class="h-120 flex items-end justify-center">
      <div class="flex flex-col w-300 space-y-16">
        <VRange v-model="state.range" size="xs" color="primary" />
        <VRange v-model="state.range" size="sm" color="secondary" />
        <VRange v-model="state.range" size="md" color="success" />
        <VRange v-model="state.range" size="lg" color="warning" />
        <VRange v-model="state.range" size="xl" color="error" />
        <VRange v-model="state.range" size="2xl" color="info" />
      </div>
    </div>
    <div class="h-60 flex items-end justify-center">
      <div class="flex flex-col w-300 space-y-5">
        <VRanges v-model="state.ranges" size="md" color="success" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const state = reactive({
  range: 10,
  ranges: [10, 70, 80],
})
</script>
