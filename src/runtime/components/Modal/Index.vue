<template>
  <slot name="activator" v-bind="{ open, close, toggle }" />
  <VOverlay v-model="modelValue" :target="target">
    <VDock position="center" drawer>
      <slot v-bind="{ ...props, ...$attrs }" />
    </vdock>
  </VOverlay>
</template>

<script lang="ts" setup>
import { useParentElement } from '@vueuse/core'
import { computed, onMounted } from 'vue'
import VOverlay from '#vui/components/Overlay/Index.vue'

export interface ModalProps {
  modalValue?: boolean
  activator?: string
  position?: LiteralUnion<'top' | 'bottom' | 'left' | 'right' | 'center'>
}

const { activator, ...props } = defineProps<ModalProps>()
const modelValue = defineModel<boolean>({ default: false })
const parent = useParentElement()

const target = computed(() => activator === 'parent' ? undefined : activator)

onMounted(() => {
  if (activator === 'parent') {
    parent.value?.addEventListener('click', open)
    parent.value?.style.setProperty('cursor', 'pointer')
  }
})

defineOptions({
  inheritAttrs: false,
})

function open() {
  console.log('open from modal')

  modelValue.value = true
}

function close() {
  modelValue.value = false
}

function toggle() {
  modelValue.value = !modelValue.value
}
</script>
