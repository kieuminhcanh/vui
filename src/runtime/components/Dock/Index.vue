<template>
  <div
    v-if="modelValue"
    v-once
    v-bind="useVuiBind(props)"
    :id="position + '-' + id"
    class="dock"
    :style="{ gridArea: `${position}-${id}` }"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { useId, watch, onUnmounted } from 'vue'
import { useVuiBind, useVuiDefaults, useAppLayout } from '#vui/composables'

export interface DockProps {
  position?: 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end'
  order?: number
  drawer?: boolean
}

const props = withDefaults(defineProps<DockProps>(), useVuiDefaults('Dock'))
const id = useId()
const modelValue = defineModel({ default: true, type: Boolean })

export interface Item {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
const { addLayoutItem, updateLayoutItem, removeLayoutItem } = useAppLayout()

if (typeof addLayoutItem !== 'undefined') {
  addLayoutItem({
    position: props.position,
    order: props.order,
    id: props.position + '-' + id,
  })
}

onUnmounted(() => {
  removeLayoutItem(props.position + '-' + id)
})

watch(() => props.order, () => {
  updateLayoutItem(props.position + '-' + id, {
    order: props.order,
  })
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .dock {
      &[drawer="true"] {
        @apply fixed h-screen top-0 left-0 z-50;
      }

    }
  }

  .content-enter-active {
    animation: wait-and-slide-up 700ms;
  }

@keyframes wait-and-slide-up {
  0% {
    transform: translateY(100%);
  }

  50% {
    transform: translateY(100%);
  }

  100% {
    transform: translateY(0);
  }
}
</style>
