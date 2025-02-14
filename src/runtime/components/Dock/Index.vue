<template>
  <Teleport defer to=".app">
    <div
      v-bind="useVuiBind(props)"
      :id="`${position}-${id}`"
      class="dock"
      :style="{ gridArea: `${position}-${id}` }"
    >
      <slot />
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { useId, watch } from 'vue'
import { useVuiBind, useVuiDefaults, useAppLayout } from '#vui/composables'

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
const { updateLayoutItem } = useAppLayout()

watch(() => props.order, () => {
  updateLayoutItem()
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .dock {}
  }
</style>
