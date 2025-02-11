<template>
  <Teleport defer to=".app">
    <VTransitionFade mode="default" duration="500">
      <div
        v-bind="useVuiBind(props)"
        :id="`${position}-${id}`"
        :key="`${position}-${order}`"
        class="dock"
        :style="{ gridArea: `${position}-${id}` }"
      >
        <slot />
      </div>
    </VTransitionFade>
  </Teleport>
</template>

<script lang="ts" setup>
import { useId, watch, onMounted } from 'vue'
import { useVuiBind, useVuiDefaults, useAppLayoutEvents } from '#vui/composables'

export interface DockProps {
  position?: 'top' | 'bottom' | 'left' | 'right' | 'start' | 'end'
  order?: number
}

const props = withDefaults(defineProps<DockProps>(), useVuiDefaults('Dock'))
const id = useId()

export interface Item {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
const { addLayoutItem, updateLayoutItem } = useAppLayoutEvents()

watch(() => props.order, () => {
  updateLayoutItem(`${props.position}-${id}`, {
    position: props.position,
    order: props.order,
    id: `${props.position}-${id}`,
  })
})

onMounted(() => {
  if (addLayoutItem) {
    addLayoutItem({
      position: props.position,
      order: props.order,
      id: `${props.position}-${id}`,
    })
  }
})
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .dock {

    }
  }
</style>
