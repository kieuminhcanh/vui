<template>
  <div
    class="col"
    v-bind="useVuiBind(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { useVuiComponentDefaults, useVuiBind } from '#vui/composables'

export interface ColProps {
  span?: number
  offset?: number
  order?: number
}

const props = withDefaults(defineProps<ColProps>(), useVuiComponentDefaults('Col'))
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .col {
      @apply px-2 py-1;
    }
  }
</style>
