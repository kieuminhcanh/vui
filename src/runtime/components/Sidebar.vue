<template>
  <KTransitionSlide v-bind="{ duration, location }">
    <KBaseElement
      v-if="modelValue"
      tag="aside"
      class="sidebar"
      v-bind="props"
    >
      <slot />
    </KBaseElement>
  </KTransitionSlide>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'

export interface SidebarProps extends BaseProps {
  location: 'left' | 'right'
  duration?: number | string
}

const { location = 'left', ...props } = defineProps<SidebarProps>()

const modelValue = defineModel({ default: true, type: Boolean })
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .sidebar {
      @apply h-full w-xs;

      &[data-location="left"] {
        @apply order-first;
      }

      &[data-location="right"] {
        @apply order-last;
      }
    }

  }
</style>
