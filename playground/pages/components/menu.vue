<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Menu</h1>

    <VCard title="Context menu (right-click)" shadow="sm" rounded="lg" class="bg-white">
      <div
        class="relative grid place-items-center h-40 rounded-lg border-2 border-dashed border-gray-200 text-gray-500 select-none"
      >
        Right-click anywhere in this box
        <VMenu activator="parent" :items="items" />
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
const items = [
  { text: "Edit", icon: "$edit" },
  { text: "Upload", icon: "$upload" },
  { text: "Delete", icon: "$delete" },
];
</script>
