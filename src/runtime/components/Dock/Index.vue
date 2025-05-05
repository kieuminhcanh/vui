<template>
  <VBaseTransitionCollapse v-bind="{ direction, duration }">
    <VBase
      v-if="modelValue"
      class="v-dock"
      v-bind="mergeProps($attrs, {
        tag,
      })"
      :style="isLayoutItem ? { gridArea: area || `layout-${position}` }: undefined"
    >
      <slot />
    </VBase>
  </VBaseTransitionCollapse>
</template>

<script lang="ts" setup>
import { mergeProps, computed } from 'vue'
import type { BaseTag } from '#vui/types'

export type DockPosition = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end' | 'center'

export interface DockItem {
  position: 'top' | 'bottom' | 'left' | 'right'
}
export interface DockProps {
  position?: LiteralUnion<DockPosition>
  area?: string
  duration?: number | string
  tag?: BaseTag
  isLayoutItem?: boolean
}

defineOptions({
  inheritAttrs: false,
})

const { position = 'top', duration = 150, isLayoutItem } = defineProps<DockProps>()
console.log(isLayoutItem)

const modelValue = defineModel({ default: true, type: Boolean })

const direction = computed(() => ['top', 'bottom'].includes(position) ? 'vertical' : 'horizontal')
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-dock {
      &[drawer="true"] {
        @apply absolute bg-default;
      }

    }
  }
</style>
