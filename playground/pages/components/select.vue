<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Select</h1>

    <VCard title="Single (string items)" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VSelect v-model="fruit" label="Fruit" placeholder="Pick one" :items="fruits" clearable />
      </div>
      <p class="mt-2 text-sm text-gray-500">Selected: {{ fruit ?? "—" }}</p>
    </VCard>

    <VCard title="Multiple (chips)" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VSelect
          v-model="picked"
          label="Fruits"
          placeholder="Pick many"
          :items="fruits"
          multiple
          chip
          clearable
        />
      </div>
      <p class="mt-2 text-sm text-gray-500">Selected: {{ picked }}</p>
    </VCard>

    <VCard title="Object items" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VSelect
          v-model="country"
          label="Country"
          placeholder="Pick a country"
          :items="countries"
          item-value="code"
          item-text="name"
          clearable
        />
      </div>
      <p class="mt-2 text-sm text-gray-500">Selected: {{ country ?? "—" }}</p>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const fruits = ["Apple", "Banana", "Cherry", "Mango", "Orange"];
const countries = [
  { code: "vn", name: "Vietnam" },
  { code: "jp", name: "Japan" },
  { code: "us", name: "United States" },
];

const fruit = ref<string>();
const picked = ref<string[]>([]);
const country = ref<string>();
</script>
