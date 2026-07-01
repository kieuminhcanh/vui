<template>
  <img v-bind="useDataFilter(props)" />
</template>

<script lang="ts" setup>
import { useDataFilter } from "#vui/composables";

export interface CarouselItemProps {
  src?: string;
  alt?: string;
}

const props = defineProps<CarouselItemProps>();
</script>
