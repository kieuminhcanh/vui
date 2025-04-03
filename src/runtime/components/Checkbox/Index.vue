<template>
  <VBaseItem
    class="v-checkbox v-input-size"
    :icon="indeterminate ? indeterminateIcon || '$checkboxIndeterminate' : modelValue ? '$checkboxOn' : '$checkboxOff'"
    v-bind="props"
    @click="onClick"
  />
</template>

<script lang="ts" setup>
import { useDefaults } from '#vui/composables'
import type { BaseContentProps, BaseIcon, BaseProps } from '#vui/types'

export interface CheckboxProps extends BaseProps, BaseContentProps {
  text?: string
  indeterminateIcon?: BaseIcon
  loading?: boolean
}

const props = withDefaults(defineProps<CheckboxProps>(), useDefaults('Checkbox'))
const modelValue = defineModel<boolean>({ default: false })
const indeterminate = defineModel<boolean>('indeterminate', { default: false })

function onClick() {
  modelValue.value = !modelValue.value
  indeterminate.value = false
}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-checkbox {
      @apply flex items-center cursor-pointer gap-2;
    }
  }
</style>
