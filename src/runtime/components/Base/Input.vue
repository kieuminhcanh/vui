<template>
  <div class="v-input-container">
    <slot name="start" />
    <VBaseInputItem
      v-bind="props"
      @clear="$emit('clear')"
    >
      <template
        v-for="slot in ['start-inner', 'default', 'end-inner']"
        :key="slot"
        #[slot]
      >
        <slot :name="slot" />
      </template>
    </VBaseInputItem>
    <slot name="end" />
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseInputItemProps, BaseProps, ButtonProps } from '#vui/types'

export interface BaseInputProps extends BaseProps, BaseInputItemProps {
  name?: string
  label?: string
  placeholder?: string
  required?: BaseBoolean
  readOnly?: BaseBoolean
  autoFocus?: BaseBoolean
  clearable?: BaseBoolean
  loading?: BaseBoolean
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'
  buttonProps?: ButtonProps
}

defineEmits(['clear'])

const props = withDefaults(defineProps<BaseInputProps>(), {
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
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-input-container {
      @apply flex items-center space-x-1;
    }

  }
</style>
