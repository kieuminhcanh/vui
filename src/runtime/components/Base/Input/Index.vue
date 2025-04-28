<template>
  <VBaseFormInput v-bind="props" :clearable="clearable && !!modelValue" @clear="modelValue = undefined">
    <input
      v-model="modelValue"
      v-bind="useVuiBindObject(props, { pick: ['autoFocus', 'disabled', 'label', 'name', 'placeholder', 'readOnly', 'type'] })"
    >
  </VBaseFormInput>
</template>

<script lang="ts" setup>
import type { BaseInputProps } from '#vui/types'
import { useVuiBindObject } from '#vui/composables'

export interface InputProps extends BaseInputProps {

}

const props = withDefaults(defineProps<InputProps>(), {
  color: 'default',
  variant: 'tonal',
  size: 'md',
  disabled: false,
  hover: true,
  required: false,
  readOnly: false,
  autoFocus: false,
  clearable: false,
  loading: false,
  type: 'text',
})
const modelValue = defineModel<string>()
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {

  }
</style>
