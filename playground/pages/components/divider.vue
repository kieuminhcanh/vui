<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Divider</h1>

    <VCard title="Horizontal" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4">
        <p>Section one</p>
        <VDivider />
        <p>Section two</p>
      </div>
    </VCard>

    <VCard title="Vertical" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex items-center gap-4 h-10">
        <span>Home</span>
        <VDivider vertical />
        <span>Docs</span>
        <VDivider vertical />
        <span>About</span>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup></script>
