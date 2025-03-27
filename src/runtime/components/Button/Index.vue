<template>
  <VBaseItem
    class="v-button-size"
    v-bind="useDataFilter(props, {
      propsIf: [[!iconOnly, { size: props.size }, { avatarProps: { ...props.avatarProps, size: props.size }, size: undefined }]],
    })"
  >
    <template v-for="(_, slot) in $slots" :key="slot">
      <slot :name="slot" />
    </template>
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useSlots, computed } from 'vue'
import type { BaseItemProps } from '#vui/types'
import { useDataFilter, useDefaults } from '#vui/composables'

export interface ButtonProps extends Omit<BaseItemProps, 'title' | 'subtitle'> {
}

const props = withDefaults(defineProps<ButtonProps>(), useDefaults('Button'))

const slots = useSlots()

const iconOnly = computed(() => !props.text && !slots.default?.())
</script>

<style>

</style>
