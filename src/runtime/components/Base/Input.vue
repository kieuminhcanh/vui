<template>
  <div class="v-input-container">
    <slot name="start-outer">
      <VButton padless v-if="startOuterButton" v-bind="startOuterButton" />
    </slot>
    <VBaseInputItem v-bind="props" @clear="$emit('clear')">
      <template v-for="slot in ['start', 'default', 'end']" :key="slot" #[slot]>
        <slot :name="slot" />
      </template>
    </VBaseInputItem>
    <slot name="end-outer">
      <VButton padless v-if="endOuterButton" v-bind="endOuterButton" />      
    </slot>
  </div>
</template>

<script
  lang="ts"
  setup
>
import type { BaseBoolean, BaseIcon, BaseInputItemProps, BaseProps, ButtonProps } from '#vui/types'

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
  startOuterButton?: ButtonProps
  endOuterButton?: ButtonProps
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
      @apply flex items-stretch **:place-content-center space-x-1 *:space-x-2 ;

      .v-input-item {
        @apply grow flex items-stretch relative *:first:ms-2 *:last:me-2;

        .v-input {
          @apply grow flex items-stretch *:grow ;
        }
      }
    }
  }
</style>
