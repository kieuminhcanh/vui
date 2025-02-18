<template>
  <VDock
    :position="position"
    :order="order"
    disabled
  >
    <aside
      class="sidebar"
      v-bind="useVuiBind(props)"
    >
      <slot />
    </aside>
  </VDock>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface SidebarProps extends BaseProps {
  position?: 'left' | 'right'
  duration?: number | string
  order?: number
  drawer?: boolean
}

const props = withDefaults(defineProps<SidebarProps>(), {
  position: 'left',
  order: 0,
  drawer: false,
})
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
