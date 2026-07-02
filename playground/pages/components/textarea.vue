<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Textarea</h1>

    <VCard title="Basic" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VTextarea v-model="text" label="Message" placeholder="Write something…" :rows="3" />
        <VTextarea label="Disabled" placeholder="Read only" disabled :rows="3" />
      </div>
    </VCard>

    <VCard title="Auto-grow" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VTextarea
          v-model="text"
          label="Grows as you type"
          placeholder="Keep typing…"
          auto-grow
          :rows="2"
          :max-height="200"
        />
      </div>
    </VCard>

    <p class="text-sm text-gray-500">Model: {{ text }}</p>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const text = ref("");
</script>
