<template>
  <div class="w-full">
    <VBase class="h-1.5 w-full overflow-hidden" variant="tonal" :color="color">
      <VBase
        class="animate-progress w-full h-full left-right"
        variant="solid"
        :color="color"
        style="transform-origin: 0% 50%"
      />
    </VBase>
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseColor } from "#vui/types";

export interface ProgressProps {
  value?: number;
  color?: BaseColor;
  indeterminate?: BaseBoolean;
}

defineProps<ProgressProps>();
</script>
