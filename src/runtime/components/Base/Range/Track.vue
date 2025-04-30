<template>
  <div
    class="v-range-track"
    :data-ui="useDataUi({ size })"
    :style="{ 'background-color': `color-mix(in oklab,var(--color-${color})10%,transparent)` }"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseColor, BaseSize } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface RangeTrackProps {
  size?: BaseSize
  color?: BaseColor
}

defineProps<RangeTrackProps>()
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {
    .v-range-track {
      @apply relative h-5 bg-gray-200 rounded-full;

      &[data-ui~="size:xs"] {
        @apply h-1;
      }

      &[data-ui~="size:sm"] {
        @apply h-1.5;
      }

      &[data-ui~="size:md"] {
        @apply h-2;
      }

      &[data-ui~="size:lg"] {
        @apply h-2.5;
      }

      &[data-ui~="size:xl"] {
        @apply h-3;
      }

      &[data-ui~="size:2xl"] {
        @apply h-3.5;
      }

    }
  }
</style>
