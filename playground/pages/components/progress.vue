<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Progress</h1>

    <VCard
      title="Linear Progress"
      subtitle="Indeterminate progress indicator bars"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      <div class="space-y-6 p-4">
        <div>
          <span class="text-xs text-gray-500 block mb-1">Primary Indicator</span>
          <VProgress color="primary" />
        </div>
        <div>
          <span class="text-xs text-gray-500 block mb-1">Success Indicator</span>
          <VProgress color="success" />
        </div>
        <div>
          <span class="text-xs text-gray-500 block mb-1">Warning Indicator</span>
          <VProgress color="warning" />
        </div>
        <div>
          <span class="text-xs text-gray-500 block mb-1">Error Indicator</span>
          <VProgress color="error" />
        </div>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
// Progress demo
</script>
