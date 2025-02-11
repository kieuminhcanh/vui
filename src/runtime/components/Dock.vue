<template>
  <Teleport defer to=".app">
    <div v-bind="useVuiBind(props)" :id="`${position}-${id}`" class="dock" :style="{ gridArea: `${position}-${id}` }">
      <slot />
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { useId, watch, onMounted } from 'vue'
import { useVuiBind, useVuiDefaults, useAppLayout } from '#vui/composables'
import { onUnmounted } from 'vue'

export interface DockProps {
  position?: 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end'
  order?: number
}

const props = withDefaults(defineProps<DockProps>(), useVuiDefaults('Dock'))
const id = useId()

export interface Item {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
const { addLayoutItem, updateLayoutItem, removeLayoutItem } = useAppLayout()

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
    .dock {}
  }
</style>
