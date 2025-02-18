<template>
  <Teleport
    v-if="mounted"
    defer
    to=".app"
    :disabled="disabled"
  >
    <div
      class="dock"
      :style="{ gridArea: `${position}-${id}` }"
    >
      <slot />
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { useId, onMounted, ref, onUnmounted, watch, inject } from 'vue'
import type { InjectionKey, Ref } from 'vue'

import type { AppLayoutItem, useAppLayout } from '#vui/composables'

export interface DockProps {
  position?: 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end'
  order?: number
  drawer?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<DockProps>(), {
  position: 'top',
  order: 0,
  drawer: false,
  disabled: false,
})
const id = useId()
// const modelValue = defineModel({ default: true, type: Boolean })

export interface Item {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}

interface AppLayout {
  items: Ref<AppLayoutItem[]>
  addLayoutItem: (item: AppLayoutItem) => void
  updateLayoutItem: (id: string, item: Partial<AppLayoutItem>) => void
  removeLayoutItem: (id: string) => void
  clearLayoutItems: () => void
}

const mounted = ref(false)

const { addLayoutItem, updateLayoutItem, removeLayoutItem } = inject<AppLayout>('app:AppLayout', {} as AppLayout)

if (addLayoutItem) {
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
onMounted(() => {
  mounted.value = true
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
