<template>
  <VBaseItem
    class="v-checkbox v-input-size"
    :icon="modelValue ? '$checkboxOn' : '$checkboxOff'"
    v-bind="props"
    @click="modelValue = !modelValue"
  />
</template>

<script lang="ts" setup>
import { useDefaults } from '#vui/composables'
import type { BaseContentProps } from '#vui/types'

export interface CheckboxProps extends BaseContentProps {
  label?: string
  indeterminate?: boolean
  defaults?: CheckboxProps
}

const props = withDefaults(defineProps<CheckboxProps>(), useDefaults('Checkbox'))
const modelValue = defineModel<boolean>({ default: false })
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-checkbox {
      @apply flex items-center cursor-pointer gap-2;
    }
  }
</style>
