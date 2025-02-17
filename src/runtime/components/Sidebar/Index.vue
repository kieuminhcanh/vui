<template>
  <VDock
    :position="position"
    :order="order"
    :drawer="drawer"
  >
    <aside
      v-if="modelValue"
      class="sidebar"
      v-bind="useVuiBind(props)"
    >
      <slot />
    </aside>
  </VDock>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface SidebarProps extends BaseProps, Pick<DockProps, 'order' | 'drawer'> {
  position?: 'left' | 'right'
  duration?: number | string
}

const props = withDefaults(defineProps<SidebarProps>(), useVuiDefaults('Sidebar'))
const modelValue = defineModel({ default: true, type: Boolean })
</script>

<style>
  @reference "../../styles/index.css";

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
