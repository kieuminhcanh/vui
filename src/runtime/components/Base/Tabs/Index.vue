<template>
  <VBase class="v-tabs">
    <template v-for="(vnode, index) in $slots.header?.()" :key="vnode.key">
      <component :is="vnode" v-bind="{ value: index, ...vnode.props }" v-model="modelValue"  />
    </template>
    <template v-for="(vnode, index) in $slots.default?.()" :key="vnode.key">
      <component :is="vnode" v-bind="{ value: index, ...vnode.props }" v-model="modelValue"  />
    </template>
  </VBase>
</template>

<script lang="ts" setup>

defineSlots<{
  default(): any
  header(): any
}>()


const modelValue = defineModel<string | number>({
  default: 0,
})


</script>

<style module>

</style>
