<template>
  <slot name="activator" v-bind="{ open, close, toggle }" />
  <VOverlay v-model="modelValue" :target="target" :style="style">
    <Transition appear :enter-active-class="animate">
      <VBase class="v-drawer" v-bind="useDataFilter({ rounded, shadow, size })">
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
import type { BaseProps } from '#vui/types'

export interface DrawerProps extends BaseProps {
  activator?: string
  position?: LiteralUnion<'top' | 'bottom' | 'left' | 'right' | 'center'>
  animate?: string
}

const { activator, position = 'center', animate = 'animate-fade-in' } = defineProps<DrawerProps>()
const modelValue = defineModel({ type: Boolean })
const parent = useParentElement()
defineOptions({
  inheritAttrs: false,
})

const target = computed(() => activator === 'parent' ? undefined : activator)

const style = computed<CSSProperties>(() => {
  switch (position) {
    case 'left':
      return {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'stretch',
      }
    case 'right':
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
