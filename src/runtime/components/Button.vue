<template>
  <component
    :is="to || href ? Link : 'button'"
    class="button"
    :type="type"
    :data-ui="useVuiData(props, { hover, size })"
    v-bind="useVuiDataFilter({ ...events, active, disabled, to, href })"
    :class="{ 'w-full': block }"
  >
    <slot
      v-if="$slots.start || startIcon || icon || loading || state.loading"
      name="start"
    >
      <KIcon
        v-if="loading || state.loading"
        name="i-mdi-loading"
        class="animate-spin icon-loading"
      />
      <KIcon
        v-else
        :name="startIcon || icon || ''"
        class="icon-start"
      />
    </slot>
    <div v-if="$slots.default || text">
      <slot>
        {{ text }}
      </slot>
    </div>
    <slot
      v-if="$slots.end || endIcon"
      name="end"
    >
      <KIcon
        v-if="endIcon"
        :name="endIcon"
        class="icon-end"
      />
    </slot>
  </component>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import Link from './Link.vue'
import type { BaseProps, LinkProps } from '#vui/types'
import { useVuiData, useVuiDataFilter } from '#vui/composables'

defineEmits(['click'])

export interface ButtonProps extends BaseProps, LinkProps {
  icon?: string
  startIcon?: string
  endIcon?: string
  loading?: boolean
  block?: boolean | 'true' | 'false'
  text?: string
  effect?: 'ripple' | 'click' | 'none'
  active?: boolean
  hover?: boolean
  disabled?: boolean
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}

const { hover = true, size = 'sm', ...props } = defineProps<ButtonProps>()

const type = props.to ? undefined : 'button'

const state = reactive({
  loading: false,
})

const events = {
  onClick: (event: MouseEvent) => {
    const callback = props.onClick?.(event)
    if (callback instanceof Promise && 'then' in callback) {
      state.loading = true
      callback.finally(() => state.loading = false)
    }
  },
}
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .button {
      @apply rounded-md inline-flex items-center gap-2 cursor-pointer select-none;

      &[disabled="true"]{
        @apply opacity-50 cursor-default;
      }

      &[data-ui~='size-xs'] {
        @apply text-xs;
      }

      &[data-ui~='size-sm'] {
        @apply text-sm;
      }

      &[data-ui~='size-md'] {
        @apply text-base;
      }

      &[data-ui~='size-lg'] {
        @apply text-lg;
      }

      &[data-ui~='size-xl'] {
        @apply text-xl;
      }

      &[data-ui~='size-2xl'] {
        @apply text-2xl;
      }

      &[data-ui~='size-3xl'] {
        @apply text-3xl;
      }
    }
  }
</style>
