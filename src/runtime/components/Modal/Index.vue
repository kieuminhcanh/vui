<template>
  <VDrawer v-model="modelValue" :position="position" :animate="animate">
    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>
    <slot />
  </VDrawer>
</template>

<script lang="ts" setup>
export interface ModalProps {
  position?: LiteralUnion<'top' | 'bottom' | 'left' | 'right' | 'center'>
  animate?: string
}

const { position = 'center', animate = 'animate-fade-in' } = defineProps<ModalProps>()

defineOptions({
  inheritAttrs: false,
})
defineEmits(['update:modelValue'])

const modelValue = defineModel({ type: Boolean })
</script>
