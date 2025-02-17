<template>
  <slot v-if="when" name="wrapper">
    <!-- @vue-expect-error -->
    <template v-for="(_, slot) in $slots">
      <slot :name="slot" />
    </template>
  </slot>
  <slot v-else />
  <!-- <WrapElement /> -->
</template>

<script lang="ts" setup>
// import { h } from 'vue'
// import { useVuiSlotChildren } from '#vui/composables'

const { when } = defineProps<{ when?: boolean }>()

// defineSlots<{
//   default: any
//   wrapper: any
// }>()

// const defaultSlotItems = useVuiSlotChildren('default')
// const defaultWrapperItems = useVuiSlotChildren('wrapper')

// function wrapper(items: any[]): any[] {
//   return items.map(vnode => h(vnode, {}, () => !Array.isArray(vnode.children) ? defaultSlotItems.map(vnode => h(vnode)) : wrapper(vnode.children)))
// }

// console.log(wrapper(defaultWrapperItems))

// const WrapElement = () => when ? wrapper(defaultWrapperItems) : defaultSlotItems.map(vnode => h(vnode))
</script>

<style lang="scss"></style>
