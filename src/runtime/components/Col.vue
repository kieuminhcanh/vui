<template>
  <div
    class="col"
    :data-ui="useVuiData(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { useVuiData } from '#vui/composables'

export interface ColProps {
  span?: number
  offset?: number
  order?: number
}

const props = defineProps<ColProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .col {
      @apply px-2 py-1;
    }
  }
</style>
