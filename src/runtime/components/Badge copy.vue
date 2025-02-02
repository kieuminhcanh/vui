<template>
  <KBaseElement
    v-if="modelValue"
    tag="span"
    class="badge"
    v-bind="{ ...props, variant, size, rounded }"
  >
    <slot>{{ props }}</slot>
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
  </KBaseElement>
</template>

<script lang="ts" setup>
import { useVuiConfig } from '#vui/composables/useVui'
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
    .badge {
      @apply inline-flex items-center gap-1 bg-default-surface/10;

      &[data-size='xs'] {
        @apply px-2 py-1 text-xs;
      }

      &[data-size='sm'] {
        @apply px-2 py-1 text-sm;
      }

      &[data-size='md'] {
        @apply px-2 py-1 text-base;
      }

      &[data-size='lg'] {
        @apply px-2 py-1 text-lg;
      }

      &[data-size='xl'] {
        @apply px-2 py-1 text-xl;
      }

      &[data-size='2xl'] {
        @apply px-2 py-1 text-2xl;
      }

      &[data-size='3xl'] {
        @apply px-2 py-1 text-3xl;
      }

    }
  }
</style>
