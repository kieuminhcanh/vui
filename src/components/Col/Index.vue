<template>
  <VBase class="v-col">
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
export interface ColProps {
  span?: number;
  offset?: number;
  order?: number;
}

// ponytail: span/offset/order are declared but not wired to grid CSS yet.
// Not forwarded to VBase (they'd leak as DOM attrs). Add grid mapping when needed.
defineProps<ColProps>();
</script>

<style>
@reference "../../styles/theme.css";

@layer base {
  .v-col {
    @apply px-2 py-1;
  }
}
</style>
