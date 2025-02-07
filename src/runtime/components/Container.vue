<template>
  <div class="container" v-bind="useVuiBind(props)">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface ContainerProps extends BaseProps {}

const props = withDefaults(defineProps<ContainerProps>(), useVuiComponentDefaults('Container'))
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .container {
      @apply p-4;

      &[ui-width='full'] {
        @apply min-w-full;
      }

    }
  }
</style>
