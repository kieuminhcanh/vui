<template>
  <VBaseWrap :wrap-if="drawer">
    <template #wrapper>
      <VDrawer v-model="modelValue" position="left">
        <slot />
      </VDrawer>
    </template>
    <VDock v-model="modelValue" v-bind="{ position, order, areaName }">
      <aside
        class="v-sidebar"
        :data-ui="useDataUi(props)"
        v-bind="$attrs"
      >
        <slot />
      </aside>
    </VDock>
  </VBaseWrap>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'
import { useVuiDefaults, useDataUi } from '#vui/composables'

export interface SidebarProps extends BaseProps, Omit<DockProps, 'position'> {
  position?: 'left' | 'right'
}

defineOptions({
  inheritAttrs: false,
})
defineEmits(['update:order'])
const propsWithDefaults = withDefaults(defineProps<SidebarProps>(), useVuiDefaults('Sidebar'))
const { areaName, ...props } = propsWithDefaults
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
