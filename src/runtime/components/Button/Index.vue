<template>
  <VBaseButton
    class="v-button-size"
    v-bind="useDataFilter($props, {
      propsIf: [[!iconOnly, { size }, { avatarProps: { ...props.avatarProps, size }, size: undefined }]],
    })"
  >
    <template v-for="(_, slot) in $slots" :key="slot">
      <slot :name="slot" />
    </template>
  </VBaseButton>
</template>

<script
  lang="ts"
  setup
>
import { useSlots, computed } from 'vue'
import type { BaseButtonProps } from '#vui/types'
import { useDataFilter, useVuiDefaults } from '#vui/composables'

export interface ButtonProps extends BaseButtonProps {

}

const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
const slots = useSlots()

const iconOnly = computed(() => !props.title && !props.subtitle && !props.text && !slots.default?.())
</script>

<style>

</style>
