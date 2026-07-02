<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Tooltip</h1>

    <VCard
      title="Basic Tooltips"
      subtitle="Hover element to reveal context"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      <div class="flex flex-wrap gap-6 items-center p-6 justify-center">
        <VTooltip text="Tooltip on Top" :options="{ position: 'top' }">
          <VButton text="Top Tooltip" variant="outlined" color="primary" />
        </VTooltip>

        <VTooltip text="Tooltip on Bottom" :options="{ position: 'bottom' }">
          <VButton text="Bottom Tooltip" variant="outlined" color="success" />
        </VTooltip>

        <VTooltip text="Tooltip on Left" :options="{ position: 'left' }">
          <VButton text="Left Tooltip" variant="outlined" color="warning" />
        </VTooltip>

        <VTooltip text="Tooltip on Right" :options="{ position: 'right' }">
          <VButton text="Right Tooltip" variant="outlined" color="error" />
        </VTooltip>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
// Tooltip demo
</script>
