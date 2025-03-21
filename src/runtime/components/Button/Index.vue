<template>
  <VBaseItem
    class="v-button-size"
    v-bind="useDataFilter($props, {
      propsIf: [[!iconOnly, { size }, { avatarProps: { ...props.avatarProps, size }, size: undefined }]],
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
import { useDataFilter, useVuiDefaults } from '#vui/composables'

export interface ButtonProps extends BaseItemProps {

}

const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
const slots = useSlots()

const iconOnly = computed(() => !props.title && !props.subtitle && !props.text && !slots.default?.())
</script>

<style>

</style>
