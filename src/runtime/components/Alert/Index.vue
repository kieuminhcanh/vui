<template>
  <div
    v-if="show"
    class="v-alert"
  >
    <VBaseButton v-bind="useDataFilter(props, { omit: ['modelValue'] })" tag="div" class="v-base-size">
      <template v-for="(_, slot) in $slots" :key="slot">
        <slot :name="slot" />
      </template>

      <template #end>
        <slot name="end" />
        <VBaseButton
          v-if="closeable"
          v-bind="{ icon: iconClose, ...closeProps }"
          @click="onClose"
        />
      </template>
    </VBaseButton>
  </div>
</template>

<script lang="ts" setup>
import { useDataFilter, useVuiDefaults } from '#vui/composables'
import type { BaseIcon, BaseBoolean, ButtonProps, AvatarProps, BaseButtonProps } from '#vui/types'

export interface AlertProps extends BaseButtonProps {
  iconClose?: BaseIcon
  closeable?: BaseBoolean
  avatarProps?: AvatarProps
  closeProps?: ButtonProps
}

const propsWithDefaults = withDefaults(defineProps<AlertProps>(), useVuiDefaults('Alert'))
const { iconClose, closeable, avatarProps, closeProps, ...props } = propsWithDefaults

const show = defineModel({ type: Boolean, default: true })
const emit = defineEmits(['close'])

function onClose() {
  show.value = false
  emit('close')
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-alert {
      @apply grid;

      .v-content {
        @apply grow;
      }
    }
  }
</style>
