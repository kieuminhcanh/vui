<template>
  <KSheet
    v-if="modelValue"
    v-model="modelValue"
    class="alert"
    v-bind="getBindData(props, { variant, shadow }, { omit: ['closeable'] })"
  >
    <slot name="start">
      <Icon
        :name="icon || icons[color||''] || icons.info"
        style="font-size: 2rem"
      />
    </slot>
    <div class="alert-content">
      <b>
        <slot name="title">
          {{ title }}
        </slot>
      </b>
      <p>
        <slot>
          {{ text }}
        </slot>
      </p>
    </div>
    <slot
      v-if="closeable"
      name="end"
    >
      <KButton
        :icon="iconClose || icons.close"
        variant="text"
        @click="onClose"
      />
    </slot>
  </KSheet>
</template>

<script lang="ts" setup>
import { getBindData } from '../utils'
import { useVuiConfig } from '#vui/composables/useVui'
import type { BaseProps, BaseContentProps } from '#vui/types'

export interface AlertProps extends BaseProps, Partial<Pick<BaseContentProps, 'title' | 'text'>> {
  icon?: string
  iconClose?: string
  closeable?: boolean
}

const { icons } = useVuiConfig()

const { variant = 'tonal', shadow = 'sm', ...props } = defineProps<AlertProps>()

const modelValue = defineModel({ type: Boolean, default: true })
const emit = defineEmits(['close'])

function onClose() {
  modelValue.value = false
  emit('close')
}
</script>

<style>
  @reference '../styles/main.css';

  @layer base {
    .alert {
      @apply flex items-center justify-between gap-2 px-2 py-1 rounded-md;

      .alert-content {
        @apply grow;
      }
    }
  }
</style>
