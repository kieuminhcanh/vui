<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 space-y-10">
      <VTooltip text="Xin chao cac ban" :options="{ position: 'top' }">
        <div class="bg-amber-200">
          Xin chao
        </div>
      </VTooltip>
      <VTooltip text="Xin chao cac ban" :options="{ position: 'bottom' }">
        <div class="bg-amber-200">
          Bottom tooltip
        </div>
      </VTooltip>
      <VTooltip text="Xin chao cac ban" :options="{ position: 'left' }">
        <div class="bg-amber-200">
          Bottom tooltip
        </div>
      </VTooltip>
      <div v-tooltip="'Xin chao cac ban'" class="bg-amber-200">
        Bottom tooltip directive
      </div>
      <!-- <VTooltip text="Xin chao cac ban" :options="{ position: 'right' }">
        <div class="bg-amber-200">
          Bottom tooltip
        </div>
      </VTooltip> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import { vTooltip } from '#vui/directives'

definePageMeta({
  layout: 'blank',
})
</script>
