<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Slider</h1>

    <VCard title="Basic" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-8 max-w-md pt-6">
        <VSlider v-model="value" label="Volume" />
        <VSlider v-model="value" label="Step 10" :step="10" />
        <VSlider v-model="temp" label="Range -20…40" :min="-20" :max="40" />
      </div>
      <p class="mt-4 text-sm text-gray-500">Volume: {{ value }} · Temp: {{ temp }}</p>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const value = ref(50);
const temp = ref(10);
</script>
