<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Input</h1>

    <VCard title="Basic" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VInput v-model="text" label="Name" placeholder="Type your name" />
        <VInput v-model="text" label="Clearable" placeholder="Type something" clearable />
        <VInput label="Disabled" placeholder="Can't type here" disabled />
        <VInput label="Password" type="password" placeholder="••••••••" />
      </div>
    </VCard>

    <VCard title="With icons" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4 max-w-md">
        <VInput v-model="text" label="Search" placeholder="Search…" icon="$search" clearable />
        <VInput v-model="text" label="Loading" placeholder="Fetching…" loading />
      </div>
    </VCard>

    <p class="text-sm text-gray-500">Model: {{ text }}</p>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const text = ref("");
</script>
