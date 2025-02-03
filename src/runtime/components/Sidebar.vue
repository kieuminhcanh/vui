<template>
  <KTransitionSlide v-bind="{ duration, location }">
    <aside
      v-if="modelValue"
      class="sidebar"
      :data-ui="useVuiData(props, { location })"
    >
      <slot />
    </aside>
  </KTransitionSlide>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface SidebarProps extends BaseProps {
  location?: 'left' | 'right'
  duration?: number | string
}

const { location = 'left', ...props } = defineProps<SidebarProps>()

const modelValue = defineModel({ default: true, type: Boolean })
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .sidebar {
      @apply h-full w-xs;

      &[data-ui~="location-left"] {
        @apply order-first;
      }

      &[data-ui~="location-right"] {
        @apply order-last;
      }
    }

  }
</style>
