<template>
  <VDock v-bind="{ position, order, areaName }">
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

export interface NavbarProps extends BaseProps, Omit<DockProps, 'position'> {
  position?: 'top' | 'bottom'
}

const propsWithDefaults = withDefaults(defineProps<NavbarProps>(), useVuiDefaults('Navbar'))
const { position = 'top', areaName, ...props } = propsWithDefaults
defineOptions({
  inheritAttrs: false,
})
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
