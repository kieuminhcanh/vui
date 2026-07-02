<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Carousel</h1>

    <VCard title="Auto-play (:items)" shadow="sm" rounded="lg" class="bg-white p-0 overflow-hidden">
      <VCarousel v-model="index" :items="slides" class="h-64" />
    </VCard>
    <p class="text-sm text-gray-500">Active slide: {{ index }}</p>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const slides = [
  { src: "https://picsum.photos/id/1015/800/400" },
  { src: "https://picsum.photos/id/1025/800/400" },
  { src: "https://picsum.photos/id/1035/800/400" },
];

const index = ref(0);
</script>
