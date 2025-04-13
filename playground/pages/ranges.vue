<template>
  <div class="pt-16">
    <div class="space-y-16">
      <VRanges v-model="state.ranges" size="md" color="success" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const state = reactive({
  ranges: [10, 70, 80],
})
</script>

<style></style>
