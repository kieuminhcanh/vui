<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Checkbox</h1>

    <VCard title="Basic" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-3">
        <VCheckbox v-model="checked" text="I agree to the terms" />
        <VCheckbox :model-value="true" text="Checked by default" />
        <VCheckbox text="Disabled" disabled />
        <VCheckbox text="Disabled + checked" :model-value="true" disabled />
      </div>
      <p class="mt-2 text-sm text-gray-500">Value: {{ checked }}</p>
    </VCard>

    <VCard title="Indeterminate" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-3">
        <VCheckbox v-model="parent" v-model:indeterminate="mixed" text="Select all" />
      </div>
      <VButton text="Toggle indeterminate" size="sm" variant="tonal" @click="mixed = !mixed" />
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const checked = ref(false);
const parent = ref(false);
const mixed = ref(true);
</script>
