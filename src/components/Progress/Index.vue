<template>
  <div class="w-full">
    <div
      class="h-1.5 w-full overflow-hidden"
      v-bind="
        useVuiBind(
          {},
          {
            defaultProps: {
              variant: 'tonal',
              color,
            },
          },
        )
      "
    >
      <div
        class="animate-progress w-full h-full left-right"
        v-bind="
          useVuiBind(
            {},
            {
              defaultProps: {
                variant: 'solid',
                color,
              },
            },
          )
        "
        style="transform-origin: 0% 50%"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseColor } from "#vui/types";
import { useVuiBind } from "#vui/composables";

export interface ProgressProps {
  value?: number;
  color?: BaseColor;
  indeterminate?: BaseBoolean;
}

defineProps<ProgressProps>();
</script>
