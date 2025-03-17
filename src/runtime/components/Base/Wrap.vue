<template>
  <template v-if="wrapIf">
    <WrapElement />
  </template>
  <template v-else>
    <slot />
  </template>
</template>

<script lang="ts" setup>
import type { VNode } from 'vue'

export interface BaseWrapProps {
  wrapIf?: boolean
}

const slots = defineSlots<{
  default(): any[]
  wrapper(): any[]
}>()

defineProps<BaseWrapProps>()
console.log(slots.wrapper?.())

const WrapElement = () => {
  const renderNode = (items: VNode[] = slots.wrapper?.()): any => items.map((vnode) => {
    if (vnode.key === '_default') {
      return slots.default?.()
    }
    if (vnode.children && typeof (vnode.children as any)?.default === 'function') {
      return h(vnode, null, () => renderNode((vnode.children as any)?.default()))
    }
    return h(vnode)
  })
  return renderNode()
}
</script>
