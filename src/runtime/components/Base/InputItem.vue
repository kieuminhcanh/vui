<template>
  <div class="v-input-item" v-bind="useVuiBind(props, { pick: ['variant', 'color', 'hover', 'rounded'] })">
    <slot name="start">
      <VButton v-if="startButton" padless size="none" v-bind="startButton" />
    </slot>
    <div class="v-input">
      <slot />
    </div>
    <slot name="end">
      <VBaseInputEvent v-if="loading || clearable || endButton" v-bind="{ loading, clearable }" @clear="$emit('clear')">
        <template #start>
          <VButton v-if="endButton" padless v-bind="endButton" size="none" />
        </template>
      </VBaseInputEvent>
    </slot>
  </div>
</template>

<script
  lang="ts"
  setup
>
import type { BaseBoolean, BaseInputEventProps, ButtonProps, BaseProps, BaseIcon } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputItemProps extends BaseInputEventProps, BaseProps {
  name?: string
  label?: string
  placeholder?: string
  required?: BaseBoolean
  readOnly?: BaseBoolean
  autoFocus?: BaseBoolean
  clearable?: boolean
  loading?: boolean
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'
  buttonProps?: ButtonProps
  startButton?: ButtonProps
  endButton?: ButtonProps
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
console.log(props)
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {

  }
</style>
