<template>
  <VTransitionSlide v-bind="{ duration, location }">
    <aside
      v-if="modelValue"
      class="sidebar"
      v-bind="useVuiBind(props)"
    >
      <slot />
    </aside>
  </VTransitionSlide>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiBind, useVuiComponentDefaults } from '#vui/composables'

export interface SidebarProps extends BaseProps {
  location?: 'left' | 'right'
  duration?: number | string
}

const props = withDefaults(defineProps<SidebarProps>(), useVuiComponentDefaults('Sidebar'))
const modelValue = defineModel({ default: true, type: Boolean })
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .sidebar {
      @apply h-full w-xs;

      &[ui-location="left"] {
        @apply order-first;
      }

      &[ui-location="right"] {
        @apply order-last;
      }
    }

  }
</style>
