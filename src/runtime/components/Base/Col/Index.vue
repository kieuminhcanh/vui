<template>
  <div
    class="col"
    v-bind="useVuiBind(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { useVuiBind } from '#vui/composables'

export interface ColProps {
  span?: number
  offset?: number
  order?: number
}

const props = defineProps<ColProps>()
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-col {
      @apply px-2 py-1;
    }
  }
</style>
