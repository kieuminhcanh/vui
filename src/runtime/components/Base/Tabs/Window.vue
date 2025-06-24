<template>
  <VBaseSheet v-if="modelValue===value" >
    <slot />    
  </VBaseSheet>
</template>

<script lang="ts" setup>
import type { SheetProps } from '#vui/types'

defineOptions({
  name: 'TabsItem',
})

export interface TabsWindowProps extends SheetProps {
  value?: string | number
}

defineEmits<{
  (e: 'tabSelect'): void
}>()

const props = defineProps<TabsWindowProps>()
const modelValue = defineModel<string | number>()
</script>

<style lang="scss"></style>
