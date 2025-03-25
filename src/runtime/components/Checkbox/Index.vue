<template>
  <VBaseInput>
    <VBaseItem
      class="v-checkbox v-input-size"
      :icon="modelValue ? '$checkboxOn' : '$checkboxOff'"
      v-bind="props"
      @click="modelValue = !modelValue"
    />
  </VBaseInput>
</template>

<script lang="ts" setup>
import { useVuiDefaults } from '#vui/composables'
import type { BaseContentProps } from '#vui/types'

export interface CheckboxProps extends BaseContentProps {
  label?: string
  indeterminate?: boolean
  defaults?: CheckboxProps
}

const props = withDefaults(defineProps<CheckboxProps>(), useVuiDefaults('Checkbox'))
const modelValue = defineModel<boolean>({ default: false })
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-checkbox {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
  }
</style>
