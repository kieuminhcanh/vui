<template>
  <VBase
    class="v-container"
    v-bind="props"
    :class="{
      [`w-${width}`]: width,
      [`h-${height}`]: height,
    }"
  >
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseColor, BaseHeight, BaseVariant, BaseWidth } from '#vui/types'

export interface ContainerProps {
  width?: BaseWidth
  height?: BaseHeight
  variant?: BaseVariant
  color?: BaseColor
}

const { width, height, ...props } = defineProps<ContainerProps>()
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-container {
      @apply p-4;

      &[data-ui~='ui-width'] {
        @apply min-w-full;
      }

    }
  }
</style>
