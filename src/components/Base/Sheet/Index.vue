<template>
  <VBase class="v-sheet" v-bind="props">
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseProps } from "#vui/types";

export interface SheetProps extends BaseProps {}

const props = defineProps<SheetProps>();
</script>
