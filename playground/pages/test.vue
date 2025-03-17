<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 space-y-10">
      <VModal>
        <template #activator="{ open }">
          <VButton @click="open">
            Open Modal
          </VButton>
        </template>

        This is a modal
      </VModal>
      <VDrawer position="left" animate="animate-slide-in-left">
        <template #activator="{ open }">
          <VButton @click="open">
            Open Drawer
          </VButton>
        </template>
        This is sidebar
      </VDrawer>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
