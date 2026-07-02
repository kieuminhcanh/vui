<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Grid (Row / Col)</h1>

    <VCard title="Equal columns (flex)" shadow="sm" rounded="lg" class="bg-white">
      <VRow>
        <VCol v-for="n in 3" :key="n" class="bg-primary/10 rounded text-center">Col {{ n }}</VCol>
      </VRow>
    </VCard>

    <VCard title="Justify / align" shadow="sm" rounded="lg" class="bg-white">
      <VRow justify="between" align="center" class="h-20">
        <VCol class="bg-primary/10 rounded text-center flex-none px-6">Start</VCol>
        <VCol class="bg-primary/10 rounded text-center flex-none px-6">End</VCol>
      </VRow>
    </VCard>

    <VCard title="Column direction" shadow="sm" rounded="lg" class="bg-white">
      <VRow direction="column">
        <VCol class="bg-primary/10 rounded text-center">Row 1</VCol>
        <VCol class="bg-primary/10 rounded text-center">Row 2</VCol>
      </VRow>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup></script>
