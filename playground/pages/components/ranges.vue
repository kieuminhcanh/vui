<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Ranges</h1>

    <VCard title="Dual handle" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-8 max-w-md pt-6">
        <VRanges v-model="price" label="Price range" color="primary" />
      </div>
      <p class="mt-4 text-sm text-gray-500">From {{ price[0] }} to {{ price[1] }}</p>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const price = ref<number[]>([20, 80]);
</script>
