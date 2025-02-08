<template>
  <div
    v-if="modelValue"
    class="alert"
    v-bind="useVuiBind(props)"
  >
    <slot name="start">
      <VIcon
        :icon="icon"
        :style="{
          fontSize: `calc(var(--text-${size}) * 2)`,
        }"
      />
    </slot>
    <VBaseContent v-bind="{ title, subtitle, text }" />
    <slot
      v-if="closeable"
      name="end"
    >
      <VButton
        v-bind="useVuiBindObject(closeProps, { defaultProps: { icon: iconClose, color: 'none' } })"
        @click="onClose"
      />
    </slot>
  </div>
</template>

<script lang="ts" setup>
import { useVuiComponentDefaults, useVuiBind, useVuiBindObject } from '#vui/composables'
import type { BaseProps, BaseContentProps, BaseIcon, BaseBoolean, ButtonProps, AvatarProps } from '#vui/types'

export interface AlertProps extends BaseProps, BaseContentProps, Partial<Pick<BaseContentProps, 'title' | 'text'>> {
  icon?: BaseIcon
  iconProps?: AvatarProps
  iconClose?: BaseIcon
  closeProps?: ButtonProps
  closeable?: BaseBoolean
}

const props = withDefaults(defineProps<AlertProps>(), useVuiComponentDefaults('Alert'))

const modelValue = defineModel({ type: Boolean, default: true })
const emit = defineEmits(['close'])

function onClose() {
  modelValue.value = false
  emit('close')
}
</script>

<style>
  @reference '../styles/index.css';

  @layer base {
    .alert {
      @apply flex items-center justify-between gap-2 px-2 py-1 rounded-md;

      .content {
        @apply grow;
      }
    }
  }
</style>
