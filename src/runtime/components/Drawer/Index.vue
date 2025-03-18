<template>
  <slot name="activator" v-bind="{ open, close, toggle }" />
  <VOverlay v-model="modelValue" :style="style" v-bind="{ duration, hideBackdrop, zIndex, target }">
    <Transition appear :enter-active-class="drawerAnimate" :style="{ 'animation-duration': `${duration}ms` }">
      <VBase class="v-drawer" v-bind="useDataFilter({ rounded, shadow, size, ...$attrs })">
        <slot v-bind="{ open, close, toggle }" />
      </VBase>
    </Transition>
  </VOverlay>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useParentElement } from '@vueuse/core'
import type { CSSProperties } from 'vue'
import VOverlay from '#vui/components/Overlay/Index.vue'
import type { BaseAnimate, BaseProps, OverlayProps } from '#vui/types'
import { useDataFilter } from '#vui/composables'

export interface DrawerProps extends BaseProps, Pick<OverlayProps, 'duration' | 'hideBackdrop' | 'zIndex'> {
  activator?: string
  position?: LiteralUnion<'top' | 'bottom' | 'left' | 'right' | 'center'>
  animate?: BaseAnimate
}

const { activator, position = 'center', animate, duration = 150 } = defineProps<DrawerProps>()
const modelValue = defineModel({ type: Boolean })
const parent = useParentElement()
defineOptions({
  inheritAttrs: false,
})

const target = computed(() => activator === 'parent' ? undefined : activator)
const drawerAnimate = computed<BaseAnimate>(() => {
  if (animate) return animate
  switch (position) {
    case 'left':
      return 'animate-slide-in-left'
    case 'right':
      return 'animate-slide-in-right'
    case 'top':
      return 'animate-slide-in-top'
    case 'bottom':
      return 'animate-slide-in-bottom'
    default:
      return 'animate-fade-in'
  }
})

const style = computed<CSSProperties>(() => {
  switch (position) {
    case 'left':
    case 'start':
      return {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'stretch',
      }
    case 'right':
    case 'end':
      return {
        display: 'flex',
        flexDirection: 'row-reverse',
        justifyContent: 'stretch',
      }
    case 'top':
      return {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'stretch',
      }
    case 'bottom':
      return {
        display: 'flex',
        flexDirection: 'column-reverse',
        justifyContent: 'stretch',
      }
    default:
      return {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }
  }
})

onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close()
    }
  })

  if (activator === 'parent') {
    parent.value?.addEventListener('click', open)
    parent.value?.style.setProperty('cursor', 'pointer')
  }
})

function open() {
  console.log('Open modal')
  modelValue.value = true
}

function close() {
  console.log('Close modal')
  modelValue.value = false
}

function toggle() {
  modelValue.value = !modelValue.value
}
</script>

<style>
@reference "../../styles/index.css";

@layer base {
  .v-drawer {
    @apply bg-default;
  }
}
</style>
