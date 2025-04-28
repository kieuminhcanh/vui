<template>
  <VTransitionCollapse :direction="direction">
    <div v-if="modelValue" class="v-dock" v-bind="$attrs" :style="{ gridArea: areaName }">
      <slot />
    </div>
  </VTransitionCollapse>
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

const props = withDefaults(defineProps<DockProps>(), {
  position: 'top',
  order: 0,
})

const modelValue = defineModel({ default: true, type: Boolean })

const direction = computed(() => ['top', 'bottom'].includes(props.position) ? 'vertical' : 'horizontal')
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
