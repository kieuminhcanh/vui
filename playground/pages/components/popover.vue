<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Popover</h1>

    <VCard title="Basic Popover" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex justify-center p-8">
        <VPopover position="bottom">
          <template #activator="{ id }">
            <VButton :id="id" text="Click to Toggle Popover" variant="solid" color="primary" />
          </template>
          <div class="p-4 w-60 border border-gray-200 shadow-lg rounded-lg bg-white">
            <h3 class="font-bold text-sm">Popover Title</h3>
            <p class="text-xs text-gray-500 mt-1">
              Popovers are perfect for showing complex contextual menus and inline options.
            </p>
          </div>
        </VPopover>
      </div>
    </VCard>

    <VCard title="Open on Hover" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex justify-center p-8">
        <VPopover position="top" open-on-hover :delay-open="100">
          <template #activator="{ id }">
            <VButton :id="id" text="Hover to Show Popover" variant="outlined" color="primary" />
          </template>
          <div class="p-4 w-60 border border-gray-200 shadow-lg rounded-lg bg-white">
            <h3 class="font-bold text-sm">Hovered Information</h3>
            <p class="text-xs text-gray-500 mt-1">
              This content displays after a small hover delay on the parent button.
            </p>
          </div>
        </VPopover>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
// Popover demo
</script>
