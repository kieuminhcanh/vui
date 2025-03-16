<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 space-y-10">
      <VModal>
        <template #activator="{ open }">
          <VButton @click="open">
            Open Dialog
          </VButton>
        </template>
        <VCard title="This is title" subtitle="This is subtitle">
          <p>This is content</p>
        </VCard>
      </VModal>
      <!-- <VButton>
        Open Dialog
        <VModal activator="parent">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VModal>
      </VButton> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import { vTooltip } from '#vui/directives'

definePageMeta({
  layout: 'blank',
})
</script>
