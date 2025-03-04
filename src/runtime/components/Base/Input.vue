<template>
  <div class="v-form-item">
    <div
      v-if="$slots.start"
      class="v-form-item-start"
    >
      <slot name="start" />
    </div>
    <div
      class="v-form-input py-0 flex relative"
      v-bind="useVuiBind(props, { pick: ['variant', 'color', 'hover', 'size', 'rounded'] })"
    >
      <slot name="start-inner" />
      <slot />
      <slot name="end-inner" />
      <VBaseInputEvent
        v-bind="{ loading, clearable }"
        @clear="$emit('clear')"
      />
    </div>
    <div
      v-if="$slots.end"
      class="v-form-item-end"
    >
      <slot name="end" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseProps, ButtonProps } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputProps extends BaseProps {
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

    .v-form-item {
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
