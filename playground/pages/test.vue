<template>
  <div class="container ">
    <div class="h-60 flex items-end justify-center">
      <div class="flex flex-col w-300 space-y-5">
        <VRange v-model="state.range" />
        {{ state.range }}
      </div>
    </div>
    <div class="h-60 flex items-end justify-center">
      <div class="flex flex-col w-300 space-y-5">
        <VRanges v-model="state.ranges" />
        {{ state.ranges }}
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
