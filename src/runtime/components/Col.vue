<template>
  <div
    class="col"
    v-bind="getBindData(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { getBindData } from '#imports'

export interface ColProps {
  span?: number
  offset?: number
  order?: number

}

const props = defineProps<ColProps>()
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .col {
      @apply px-2 py-1;
    }
  }
</style>
