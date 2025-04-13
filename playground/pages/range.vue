<template>
  <div class="space-y-16 mt-16">
    <VRange v-model="state.range" size="xs" color="primary" />
    <VRange v-model="state.range" size="sm" color="secondary" />
    <VRange v-model="state.range" size="md" color="success" />
    <VRange v-model="state.range" size="lg" color="warning" />
    <VRange v-model="state.range" size="xl" color="error" />
    <VRange v-model="state.range" size="2xl" color="info" />
  </div>
</template>

<script lang="ts" setup>
const state = reactive({
  range: 10,
})
</script>

<style></style>
