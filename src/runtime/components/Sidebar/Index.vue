<template>
  <VBaseWrap :wrap-if="drawer">
    <template #wrapper>
      <VDrawer v-model="modelValue" position="left">
        <slot />
      </VDrawer>
    </template>
    <VDock v-bind="{ position, order }">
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
  </VBaseWrap>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface SidebarProps extends BaseProps, Omit<DockProps, 'position'> {
  position?: 'left' | 'right'
  duration?: number | string
  order?: number
}

const props = withDefaults(defineProps<SidebarProps>(), useVuiDefaults('Sidebar'))
const modelValue = defineModel({ default: true, type: Boolean })
const drawer = defineModel('drawer', { type: Boolean })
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
