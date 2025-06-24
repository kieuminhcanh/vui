<template>
  <VBaseItem
    v-if="!iconOnly"
    class="v-button"
    v-bind="props"
  >
    <template v-for="(_, slot) in $slots" :key="slot">
      <slot :name="slot" />
    </template>
  </VBaseItem>
  <VBaseButtonIcon
    v-else
    v-bind="props"
  />
</template>

<script lang="ts" setup>
import { useSlots, computed, mergeProps } from 'vue'
import type { BaseItemProps } from '#vui/types'

export interface ButtonProps extends Omit<BaseItemProps, 'title' | 'subtitle'> {
}

const props = defineProps<ButtonProps>()

const slots = useSlots()

const iconOnly = computed(() => !props.text && !slots.default?.())
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-button {
      &.size-xs {
        @apply h-6 text-xs px-2;
      }
      &.size-sm {
        @apply h-8 text-sm px-3;
      }
      &.size-md {
        @apply h-10 px-4 text-md gap-1.5;
      }
      &.size-lg {
        @apply h-12 px-5 text-lg gap-1.5;
      }
      &.size-xl {
        @apply h-14 px-6 text-xl gap-2;
      }
      &.size-2xl {
        @apply h-16 px-7 text-2xl gap-2;
      }
    }
  }
</style>
