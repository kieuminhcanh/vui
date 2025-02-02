<template>
  <span
    v-if="modelValue"
    class="badge"
    :data-ui="useVuiData(props, { variant, size, rounded })"
  >
    <slot>{{ text }}</slot>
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
  </span>
</template>

<script lang="ts" setup>
import { useVuiConfig, useVuiData } from '#vui/composables/useVui'
import type { BaseProps } from '#vui/types'

export interface BadgeProps extends BaseProps {
  closeable?: boolean
  iconClose?: string
  text?: string
}

const emit = defineEmits(['close'])
const modelValue = defineModel({ type: Boolean, default: true })

const { variant = 'tonal', size = 'xs', rounded = 'sm', ...props } = defineProps<BadgeProps>()

const { icons } = useVuiConfig()

function onClose() {
  emit('close')
  modelValue.value = false
}
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
  }
</style>
