<template>
  <VBaseDock v-bind="{ position, order, areaName, duration }">
    <VBase tag="nav" class="v-navbar" v-bind="{ ...props, ...$attrs }">
      <div v-if="$slots.start">
        <slot name="start" />
      </div>
      <div v-if="$slots.default">
        <slot name="default" />
      </div>
      <div v-if="$slots.end">
        <slot name="end" />
      </div>
    </VBase>
  </VBaseDock>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'

export interface NavbarProps extends BaseProps, Omit<DockProps, 'position'> {
  position?: 'top' | 'bottom'
}

const { position = 'top', duration, areaName, ...props } = defineProps<NavbarProps>()
defineOptions({
  inheritAttrs: false,
})
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-navbar {
      @apply flex items-center justify-between;

      &.size-xs {
        @apply px-1 py-0.5;
      }

      &.size-sm {
        @apply px-2 py-1;
      }

      &.size-md {
        @apply px-4 py-2;
      }

      &.size-lg {
        @apply px-8 py-4;
      }

      &.size-xl {
        @apply px-12 py-6;
      }

      &.size-2xl {
        @apply px-16 py-8;
      }

      & * {
        @apply flex space-x-2 items-center;
      }
    }
  }
</style>
