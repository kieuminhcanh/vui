<template>
  <template v-if="wrapIf">
    <WrapElement />
  </template>
  <template v-else>
    <slot />
  </template>
</template>

<script lang="ts" setup>
import { h } from "vue";

export interface BaseWrapProps {
  wrapIf?: boolean;
}

const slots = defineSlots<{
  default(): any;
  wrapper(): any;
}>();

defineProps<BaseWrapProps>();

const WrapElement = () => {
  const renderNode = (items: any[] = slots.wrapper?.()): any =>
    items.map((vnode) => {
      if (vnode.key === "_default") {
        return slots.default?.();
      }
      if (vnode.children && typeof vnode.children?.default === "function") {
        return h(vnode, null, () => renderNode(vnode.children?.default()));
      }
      return h(vnode);
    });
  return renderNode();
};
</script>
