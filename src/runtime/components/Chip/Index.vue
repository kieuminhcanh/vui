<template>
  <span
    v-if="modelValue"
    class="v-chip"
    v-bind="useVuiBind(props)"
  >
    <VAvatar
      v-if="startIcon"
      v-bind="{ ...startIcon, size }"
    />
    <slot>
      <span>
        {{ text }}
      </span>
    </slot>
    <VAvatar
      v-if="endIcon"
      v-bind="{ ...endIcon, size }"
    />
    <VButton
      v-if="closable"
      icon="$close"
      aspect="square"
      v-bind="buttonProps"
      @click="onClose"
    />
  </span>
</template>

<script lang="ts" setup>
import { useVuiBind, useVuiDefaults } from '#vui/composables'
import type { AvatarProps, BaseBoolean, BaseProps, ButtonProps } from '#vui/types'

export interface ChipProps extends BaseProps {
  text?: string
  closable?: BaseBoolean
  buttonProps?: ButtonProps
  startIcon?: AvatarProps
  endIcon?: AvatarProps
}

const emit = defineEmits(['close'])
const props = withDefaults(defineProps<ChipProps>(), useVuiDefaults('Chip'))

const modelValue = defineModel<boolean>({ default: true })

function onClose(e: Event) {
  modelValue.value = false
  emit('close', e)
}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-chip {
      @apply inline-flex items-center px-2 py-1 space-x-0.5 text-sm font-medium;

      &:has(> *:first-child:is(.v-avatar)){
        @apply ps-0.5 py-0.5;
      }

      &:has(> *:last-child:is(.v-avatar)){
        @apply pe-0.5 py-0.5;
      }
    }

  }
</style>
