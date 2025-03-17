<template>
  <div class="v-dock" v-bind="$attrs" :drawer="drawer" :style="style" :data-ui="useDataUi({ shadow, rounded })">
    <slot />
  </div>
</template>

<script
  lang="ts"
  setup
>
import { useId, onMounted, ref, onUnmounted, watch, inject, computed } from 'vue'
import type { Ref, CSSProperties } from 'vue'

import { useDataUi, type AppLayoutItem } from '#vui/composables'
import type { BaseRounded, BaseShadow } from '#vui/types'

export type DockPosition = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end' | 'center'

export interface DockProps {
  position?: LiteralUnion<DockPosition>
  order?: number
  drawer?: boolean
  disabled?: boolean
  width?: string | number
  height?: string | number
  shadow?: BaseShadow
  rounded?: BaseRounded
}

const props = withDefaults(defineProps<DockProps>(), {
  position: 'top',
  order: 0,
  drawer: false,
  disabled: false,
  width: 360,
  height: 300,
  shadow: 'md',
  rounded: 'md',
})

const id = useId()
defineOptions({
  inheritAttrs: false,
})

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

const style = computed<CSSProperties>(() => {
  if (!props.drawer) {
    return { gridArea: `${props.position}-${id}` }
  }
  const drawerStyle: CSSProperties = {}
  switch (props.position) {
    case 'left':
      return {
        ...drawerStyle,
        left: 0,
        top: 0,
        bottom: 0,
        width: props.width.toString().endsWith('%') ? props.width : `${props.width}px`,
      }
    case 'right':
      return {
        ...drawerStyle,
        right: 0,
        top: 0,
        bottom: 0,
        width: props.width.toString().endsWith('%') ? props.width : `${props.width}px`,
      }
    case 'top':
      return {
        ...drawerStyle,
        top: 0,
        left: 0,
        right: 0,
        height: props.height.toString().endsWith('%') ? props.height : `${props.height}px`,
      }
    case 'bottom':
      return {
        ...drawerStyle,
        bottom: 0,
        left: 0,
        right: 0,
        height: props.height.toString().endsWith('%') ? props.height : `${props.height}px`,
      }
    case 'center':
      return {
        ...drawerStyle,
        display: 'flex',
        placeContent: 'center',
        alignSelf: 'center',
        width: props.width.toString().endsWith('%') ? props.width : `${props.width}px`,
        height: props.height.toString().endsWith('%') ? props.height : `${props.height}px`,
      }
    default:
      return drawerStyle
  }
})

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
