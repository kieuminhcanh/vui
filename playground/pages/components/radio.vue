<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Radio</h1>

    <VCard title="Basic group" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-3">
        <VRadio v-model="plan" name="plan" value="free" text="Free" />
        <VRadio v-model="plan" name="plan" value="pro" text="Pro" />
        <VRadio v-model="plan" name="plan" value="team" text="Team" />
        <VRadio v-model="plan" name="plan" value="off" text="Disabled" disabled />
      </div>
      <p class="mt-2 text-sm text-gray-500">Selected: {{ plan }}</p>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const plan = ref<string>("free");
</script>
