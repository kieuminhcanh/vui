<template>
  <div class="v-dock" v-bind="$attrs" :drawer="drawer" :style="{ gridArea: `${position}-${id}` }">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { useId, onMounted, ref, onUnmounted, watch, inject } from 'vue'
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
  drawer?: boolean
}

const props = withDefaults(defineProps<DockProps>(), {
  position: 'top',
  order: 0,
})

const id = useId()
defineOptions({
  inheritAttrs: false,
})

interface AppLayout {
  items: Ref<AppLayoutItem[]>
  addLayoutItem: (item: AppLayoutItem) => void
  updateLayoutItem: (id: string, item: Partial<AppLayoutItem>) => void
  removeLayoutItem: (id: string) => void
  clearLayoutItems: () => void
}

// const style = computed<CSSProperties>(() => {
//   if (!props.drawer) {
//     return { gridArea: `${props.position}-${id}` }
//   }
//   const drawerStyle: CSSProperties = {}
//   switch (props.position) {
//     case 'left':
//       return {
//         ...drawerStyle,
//         left: 0,
//         top: 0,
//         bottom: 0,
//       }
//     case 'right':
//       return {
//         ...drawerStyle,
//         right: 0,
//         top: 0,
//         bottom: 0,
//       }
//     case 'top':
//       return {
//         ...drawerStyle,
//         top: 0,
//         left: 0,
//         right: 0,
//       }
//     case 'bottom':
//       return {
//         ...drawerStyle,
//         bottom: 0,
//         left: 0,
//         right: 0,
//       }
//     case 'center':
//       return {
//         ...drawerStyle,
//         display: 'flex',
//         placeContent: 'center',
//         alignSelf: 'center',
//       }
//     default:
//       return drawerStyle
//   }
// })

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
  if (removeLayoutItem) {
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
