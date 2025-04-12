<template>
  <div class="v-range-track" :data-ui="useDataUi(props)">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseSize } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface RangeTrackProps {
  size?: BaseSize
}

const props = defineProps<RangeTrackProps>()
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-range-track {
      @apply relative h-5 bg-gray-200 rounded-full;
    }
  }
</style>
