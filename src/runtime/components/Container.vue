<template>
  <div
    class="container"
    :data-ui="useVuiData(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseColor, BaseHeight, BaseWidth } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface ContainerProps {
  width?: BaseWidth
  height?: BaseHeight
  color?: BaseColor
}

const props = defineProps<ContainerProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .container {
      @apply p-4;

      &[data-ui~='width-full'] {
        @apply min-w-full;
      }

    }
  }
</style>
