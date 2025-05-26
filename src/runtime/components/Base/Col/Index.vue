<template>
  <VBase
    class="v-col"
    v-bind="props"
  >
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
export interface ColProps {
  span?: number
  offset?: number
  order?: number
}

const props = defineProps<ColProps>()
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-col {
      @apply px-2 py-1;
    }
  }
</style>
