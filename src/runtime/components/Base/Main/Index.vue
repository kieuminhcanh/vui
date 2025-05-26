<template>
  <VBase
    tag="main"
    class="v-main"
    v-bind="props"
  >
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
export interface MainProps {}

const props = defineProps<MainProps>()
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-main {
      grid-area: main;
    }
  }
</style>
