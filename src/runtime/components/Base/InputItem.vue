<template>
  <div class="v-input-item" v-bind="useVuiBind(props, { pick: ['variant', 'color', 'hover', 'rounded'] })">
    <div class="v-input-item-start" v-if="startButton">
      <slot name="start">
        <VButton padless v-if="startButton" v-bind="startButton" />
      </slot>
    </div>
    <div class="v-input">
      <slot />
    </div>
    <slot name="end">
      <VBaseInputEvent v-bind="{ loading, clearable }" v-if="loading || clearable || endButton" @clear="$emit('clear')">
        <template #start>
          <VButton padless v-if="endButton" v-bind="endButton" />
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
  clearable?: BaseBoolean
  loading?: BaseBoolean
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
console.log(props);

</script>

<style>
  @reference '../../styles/index.css';

  @layer base {}
</style>
