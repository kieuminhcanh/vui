<template>
  <WrapElement />
</template>

<script lang="ts" setup>
import { h } from 'vue'
import { useVuiSlotChildren } from '#vui/composables'

const { is } = defineProps<{ is?: boolean }>()

defineSlots<{
  default: any
  wrapper: any
}>()

const defaultSlotItems = useVuiSlotChildren('default')
const defaultWrapperItems = useVuiSlotChildren('wrapper')

function wrapper(items: any[]): any {
  return items.map(vnode => h(vnode, {}, !Array.isArray(vnode.children) ? defaultSlotItems.map(vnode => h(vnode)) : wrapper(vnode.children)))
}

const WrapElement = () => is ? wrapper(defaultWrapperItems) : defaultSlotItems.map(vnode => h(vnode))
</script>

<style lang="scss"></style>
