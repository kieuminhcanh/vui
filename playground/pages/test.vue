<template>
  <div class="container w-screen h-screen flex justify-center items-center">
    <div class="w-1/2 h-1/2 flex  gap-4">
      <VButton variant="outlined" class="h-40">
        Click to show popover
        <VPopover activator="parent" position="right-top" open-on-hover>
          <div class="p-4">
            This is a popover.
          </div>
        </VPopover>
      </VButton>
      <VPopover position="left" open-on-hover>
        <template #activator="{ id }">
          <VButton :id="id">
            Click to show popover
          </VButton>
        </template>
        <div class="p-4">
          This is a popover.
        </div>
      </VPopover>
      <VButton id="popover">
        Click to show popover by id
      </VButton>
      <VPopover activator="#popover" open-on-hover>
        <div class="p-4">
          This is a popover id.
        </div>
      </VPopover>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
