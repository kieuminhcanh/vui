<template>
  <span
    v-if="modelValue"
    class="v-badge"
    v-bind="useVuiBind(props)"
  >
    <slot>{{ text }}</slot>
    <slot
      v-if="closeable"
      name="end"
    >
      <VButton
        v-bind="useVuiBindObject(closeButtonProps, { defaultProps: { icon: iconClose } })"
        @click="onClose"
      />
    </slot>
  </span>
</template>

<script lang="ts" setup>
import { useVuiDefaults, useVuiBindObject } from '#vui/composables'
import type { BaseProps, ButtonProps } from '#vui/types'

export interface BadgeProps extends BaseProps {
  closeable?: boolean
  iconClose?: string
  closeButtonProps?: ButtonProps
  text?: string
}

const emit = defineEmits(['close'])
const modelValue = defineModel({ type: Boolean, default: true })

const props = withDefaults(defineProps<BadgeProps>(), useVuiDefaults('Badge'))

function onClose() {
  emit('close')
  modelValue.value = false
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
  }
</style>
