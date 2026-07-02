<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">List</h1>

    <VCard title="Slot items" shadow="sm" rounded="lg" class="bg-white p-0 overflow-hidden">
      <VList>
        <VListItem text="Search" icon="$search" />
        <VListItem text="Starred" icon="$ratingFull" active active-color="primary" />
        <VListItem text="Upload" icon="$upload" />
        <VListItem text="Trash" icon="$delete" />
      </VList>
    </VCard>

    <VCard title="From :items prop" shadow="sm" rounded="lg" class="bg-white p-0 overflow-hidden">
      <VList :items="items" />
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
const items = [
  { text: "New file", icon: "$file" },
  { text: "Edit", icon: "$edit" },
  { text: "Calendar", icon: "$calendar" },
];
</script>
