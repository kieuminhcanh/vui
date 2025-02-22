<template>
  <VDock
    :position="position"
    :order="order"
    :drawer="drawer"
    disabled
  >
    <VTransitionCollapse direction="horizontal">
      <aside
        v-if="modelValue"
        class="v-sidebar"
        v-bind="useVuiBind(props)"
      >
        <slot />
      </aside>
    </VTransitionCollapse>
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
    .v-sidebar {
      @apply h-full w-xs text-nowrap;

      &[data-ui~="location:left"] {
        @apply order-first;
      }

      &[data-ui~="location:right"] {
        @apply order-last;
      }
    }

  }
</style>
