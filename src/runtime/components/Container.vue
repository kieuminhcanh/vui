<template>
  <div
    class="container"
    v-bind="getBindData(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { SheetProps } from './Sheet.vue'
import { getBindData } from '#imports'

export interface ContainerProps extends Partial<Pick<SheetProps, 'height' | 'width' | 'color'>> { }

const props = defineProps<ContainerProps>()
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .container {
      @apply p-4;

      &[data-width='full'] {
        min-width: 100%;
      }

    }
  }
</style>
