<template>
  <component
    :is="tag"
    class="button"
    v-bind="{
      type,
      disabled: props.loading || state.loading,
      ...getBindData(props, { hover }, { pick: ['color', 'size', 'variant', 'rounded', 'effect', 'block', 'active', 'shadow', 'hover'] }),
      ...events,
    }"
  >
    <slot
      v-if="$slots.start || startIcon || icon || loading || state.loading"
      name="start"
    >
      <Icon
        v-if="loading || state.loading"
        name="i-mdi-loading"
        class="animate-spin icon-loading"
      />
      <Icon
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
      <Icon
        v-if="endIcon"
        :name="endIcon"
        class="icon-end"
      />
    </slot>
  </component>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { RouterLinkProps } from 'vue-router'
import Link from './Link.vue'
import type { SheetProps } from './Sheet.vue'
import { getBindData } from '#imports'
import { Icon } from '#components'

defineEmits(['click'])

export interface ButtonProps extends SheetProps {
  icon?: string
  startIcon?: string
  endIcon?: string
  loading?: boolean
  block?: boolean | 'true' | 'false'
  text?: string
  to?: string | RouterLinkProps
  effect?: 'ripple' | 'click' | 'none'
  active?: boolean
  hover?: boolean
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}

defineOptions({
  inheritAttrs: false,
})

const {
  hover = true,
  ...props } = defineProps<ButtonProps>()

const tag = props.to ? Link : 'button'
const type = props.to ? undefined : 'button'

if (props.text) {
  console.log(props)
}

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
  @reference "../styles/main.css";

  @layer base {
    .button {
      @apply rounded-md inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed select-none;

      &:not([data-variant]) {
        @apply bg-default-surface/1 px-2 py-1;
      }

      &[data-block="true"] {
        @apply w-full;
      }

      &[data-size='xs'] {
        @apply text-xs;
      }

      &[data-size='sm'] {
        @apply text-sm;
      }

      &[data-size='md'] {
        @apply text-base;
      }

      &[data-size='lg'] {
        @apply text-lg;
      }

      &[data-size='xl'] {
        @apply text-xl;
      }

      &[data-size='2xl'] {
        @apply text-2xl;
      }

      &[data-size='3xl'] {
        @apply text-3xl;
      }
    }
  }
</style>
