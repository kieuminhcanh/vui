<template>
  <div
    class="v-input-item"
    v-bind="useVuiBind(props, { pick: ['variant', 'color', 'hover', 'rounded'] })"
  >
    <slot name="start-inner" />
    <div class="v-input">
      <slot />
    </div>
    <slot name="end-inner" />
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseInputEventProps, ButtonProps, BaseProps } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputItemProps extends BaseInputEventProps, BaseProps {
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

const props = withDefaults(defineProps<BaseInputItemProps>(), {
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
      .v-input-item {
        @apply grow flex items-center space-x-1 relative;

        &:has(:focus) {
          /* @apply ; */
        }

        .v-input {
          @apply grow flex flex-col;
        }
      }
    }

  }
</style>
