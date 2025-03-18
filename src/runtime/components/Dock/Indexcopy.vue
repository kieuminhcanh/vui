<template>
  <VTransitionCollapse :direction="direction">
    <div v-if="modelValue" class="v-dock" :style="{ gridArea: `${position}-${id}` }" v-bind="$attrs">
      <slot />
    </div>
  </VTransitionCollapse>
</template>

<script lang="ts" setup>
import { useId, onMounted, ref, onUnmounted, watch, inject, computed } from 'vue'
import type { Ref } from 'vue'

import type { AppLayoutItem } from '#vui/composables'

export type DockPosition = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end' | 'center'

export interface DockItem {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
export interface DockProps {
  position?: LiteralUnion<DockPosition>
  order?: number
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DockProps>(), {
  position: 'top',
  order: 0,
})

const id = useId()

const modelValue = defineModel({ default: true, type: Boolean })

interface AppLayout {
  items: Ref<AppLayoutItem[]>
  addLayoutItem: (item: AppLayoutItem) => void
  updateLayoutItem: (id: string, item: Partial<AppLayoutItem>) => void
  removeLayoutItem: (id: string) => void
  clearLayoutItems: () => void
}

const mounted = ref(false)

const direction = computed(() => ['top', 'bottom'].includes(props.position) ? 'vertical' : 'horizontal')

const { addLayoutItem, updateLayoutItem, removeLayoutItem } = inject<AppLayout>('app:AppLayout', {} as AppLayout)

if (addLayoutItem) {
  addLayoutItem({
    position: props.position,
    order: props.order,
    id: props.position + '-' + id,
  })
}

onUnmounted(() => {
  if (removeLayoutItem) {
    console.log('removeLayoutItem', props.position + '-' + id)

    removeLayoutItem(props.position + '-' + id)
  }
})

watch(() => props.order, () => {
  updateLayoutItem(props.position + '-' + id, {
    order: props.order,
  })
})
onMounted(() => {
  mounted.value = true
})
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
