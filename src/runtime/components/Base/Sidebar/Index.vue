<template>
  <VBaseWrap :wrap-if="drawer">
    <template #wrapper>
      <VBaseDrawer v-model="modelValue" position="left">
        <slot />
      </VBaseDrawer>
    </template>
    <VBaseDock v-model="modelValue" v-bind="{ position, order, areaName }">
      <aside
        class="v-sidebar"
        :data-ui="useDataUi(props)"
        v-bind="$attrs"
      >
        <slot />
      </aside>
    </VBaseDock>
  </VBaseWrap>
</template>

<script lang="ts" setup>
import type { BaseProps, DockProps } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface SidebarProps extends BaseProps, Omit<DockProps, 'position'> {
  position?: 'left' | 'right'
}

defineOptions({
  inheritAttrs: false,
})
defineEmits(['update:order'])
const { areaName, ...props } = defineProps<SidebarProps>()
const modelValue = defineModel({ default: true, type: Boolean })
const drawer = defineModel('drawer', { type: Boolean })
</script>

<style>
  @reference "../../../styles/index.css";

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
