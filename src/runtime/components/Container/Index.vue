<template>
  <div
    class="v-container"
    v-bind="useVuiBind(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseColor, BaseHeight, BaseVariant, BaseWidth } from '#vui/types'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface ContainerProps {
  width?: BaseWidth
  height?: BaseHeight
  variant?: BaseVariant
  color?: BaseColor
}

const props = withDefaults(defineProps<ContainerProps>(), useVuiDefaults('Container'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-container {
      @apply p-4;

      &[data-ui~='ui-width'] {
        @apply min-w-full;
      }

    }
  }
</style>
