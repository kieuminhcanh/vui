<template>
  <VBase class="v-tabs">
    <template v-for="(vnode, index) in $slots.default?.()" :key="vnode.key">
      <component :is="vnode" v-bind="{ value: index, ...vnode.props }" v-model="modelValue"  />
    </template>
  </VBase>
</template>

<script lang="ts" setup>


const modelValue = defineModel<string | number>({
  default: 0,
})


</script>

<style lang="scss"></style>
