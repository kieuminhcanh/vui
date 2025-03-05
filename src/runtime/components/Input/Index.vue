<template>
  <VBaseInput>
    <input
      v-model="modelValue"
      v-bind="useVuiBindObject(props, { pick: ['autoFocus', 'disabled', 'label', 'name', 'placeholder', 'readOnly', 'type'] })"
      class="v-input"
    >
  </VBaseInput>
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
const modelValue = defineModel<string>({ default: '' })
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {

    .v-input-container {
      @apply flex space-x-2 items-center ;

      .v-form-input {
        @apply grow flex space-x-1;

        &:has(:focus) {
          /* @apply ; */
        }

        .v-input {
          @apply grow;
        }
      }
    }

  }
</style>
