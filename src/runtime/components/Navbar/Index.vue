<template>
  <VDock position="top" disabled>
    <nav
      class="v-navbar"
      v-bind="useVuiBind(props)"
    >
      <div v-if="$slots.start">
        <slot name="start" />
      </div>
      <div v-if="$slots.default">
        <slot />
      </div>
      <div v-if="$slots.end">
        <slot name="end" />
      </div>
    </nav>
  </VDock>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'
import { useVuiDefaults, useVuiBind } from '#vui/composables'

export interface NavbarProps extends BaseProps, Pick<DockProps, 'position' | 'order'> {
  position?: 'top' | 'bottom'
}

const props = withDefaults(defineProps<NavbarProps>(), useVuiDefaults('Navbar'))
defineOptions({
  inheritAttrs: false,
})

// const { style } = useLayout(props)
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-navbar {
      @apply flex items-center justify-between;

      & * {
        @apply flex items-center space-x-2 shadow-none;
      }
    }
  }
</style>
