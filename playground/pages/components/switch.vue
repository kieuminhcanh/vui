<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Switch</h1>

    <VCard title="Basic" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-3">
        <VSwitch v-model="on" text="Enable notifications" />
        <VSwitch :model-value="true" text="On by default" />
        <VSwitch text="Disabled" disabled />
        <VSwitch text="Loading" loading />
      </div>
      <p class="mt-2 text-sm text-gray-500">Value: {{ on }}</p>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const on = ref(false);
</script>
