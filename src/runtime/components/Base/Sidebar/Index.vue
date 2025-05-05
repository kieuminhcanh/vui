<template>
  <VBaseWrap :wrap-if="drawer">
    <template #wrapper>
      <VBaseDrawer v-model="modelValue" position="left">
        <slot />
      </VBaseDrawer>
    </template>
    <VDock v-model="modelValue" v-bind="{ position, duration, area, isLayoutItem }">
      <VBase class="v-sidebar" v-bind="mergeProps({ ...$attrs, ...props })">
        <slot />
      </VBase>
    </VDock>
  </VBaseWrap>
</template>

<script lang="ts" setup>
import { mergeProps } from 'vue'
import type { BaseProps, DockProps } from '#vui/types'

export interface SidebarProps extends BaseProps, DockProps {
  position?: 'left' | 'right'
}

defineOptions({
  inheritAttrs: false,
})
defineEmits(['update:order'])
const { position, area, duration, isLayoutItem, ...props } = defineProps<SidebarProps>()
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
