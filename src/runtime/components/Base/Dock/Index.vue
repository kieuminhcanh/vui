<template>
  <VBaseTransitionCollapse
    v-bind="{ direction, duration }"
  >
    <div v-if="modelValue" class="v-dock" v-bind="$attrs" :style="{ gridArea: areaName }">
      <slot />
    </div>
  </VBaseTransitionCollapse>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

export type DockPosition = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end' | 'center'

export interface DockItem {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
export interface DockProps {
  position?: LiteralUnion<DockPosition>
  order?: number
  areaName?: string
  duration?: number | string
}

defineOptions({
  inheritAttrs: false,
})

const { position = 'top', duration = 150 } = defineProps<DockProps>()

const modelValue = defineModel({ default: true, type: Boolean })

const direction = computed(() => ['top', 'bottom'].includes(position) ? 'vertical' : 'horizontal')
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-dock {
      &[drawer="true"] {
        @apply absolute bg-default;
      }

    }
  }
</style>
