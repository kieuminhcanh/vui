<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Accordion</h1>

    <VCard title="Single Expand (Default)" shadow="sm" rounded="lg" class="bg-white">
      <VAccordions>
        <VAccordionsItem
          title="Section 1"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Product details go here."
          opened
        />
        <VAccordionsItem
          title="Section 2"
          text="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Pricing options."
        />
        <VAccordionsItem
          title="Section 3"
          text="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."
        />
      </VAccordions>
    </VCard>

    <VCard title="Multiple Expand Allowed" shadow="sm" rounded="lg" class="bg-white">
      <VAccordions multiple>
        <VAccordionsItem
          title="Accordion Item A"
          text="You can open multiple items at once in this accordion setup."
          opened
        />
        <VAccordionsItem
          title="Accordion Item B"
          text="This allows for dense informational hierarchies where user can read both."
          opened
        />
      </VAccordions>
    </VCard>

    <VCard title="Custom Colors & Outlined Variant" shadow="sm" rounded="lg" class="bg-white">
      <VAccordions class="border border-gray-200 rounded-lg overflow-hidden">
        <VAccordionsItem
          title="Primary Accordion"
          text="Primary colored panel"
          color="primary"
          variant="outlined"
        />
        <VAccordionsItem
          title="Success Accordion"
          text="Success colored panel"
          color="success"
          variant="outlined"
        />
      </VAccordions>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
// Accordion demo
</script>
