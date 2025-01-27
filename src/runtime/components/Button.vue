<template>
  <component
    :is="tag"
    :data-variant="variant"
    :data-color="color"
    :data-rounded="rounded"
    :data-effect="effect"
    :data-size="size"
    :data-block="block"
    :data-active="active"
    :data-shadow="shadow"
    :type
    class="k-button"
    :disabled="props.loading || state.loading"
    v-bind="{ ...events, to: to }"
  >
    <!-- <div class="bg-red-100 aspect-square"> -->
    <!-- <Icon v-if="prependIcon" :name="prependIcon" /> -->
    <Icon v-if="icon" :name="icon" class="shrink-0 size-6" />
    <!-- <Icon v-if="loading || state.loading" name="i-mdi-loading" class="animate-spin" /> -->
    <!-- </div> -->
    <span v-if="$slots.default || text">
      <slot>
        {{ text }}
      </slot>
    </span>
    <Icon v-if="appendIcon" :name="appendIcon" />
  </component>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { RouterLinkProps } from 'vue-router'
import type { ButtonVariant } from '../types'
import Link from './Link.vue'

defineEmits(['click'])

const { color = 'default', size = 'sm', block = false, variant = 'solid', rounded = 'sm', effect = 'click', ...props } = defineProps<Partial<{
  icon: string
  appendIcon: string
  prependIcon: string
  loading: boolean
  block: boolean
  text: string
  color: string
  shadow: string
  variant: ButtonVariant
  to: string | RouterLinkProps
  effect: 'ripple' | 'click' | 'none'
  rounded: string
  size: string
  active?: boolean
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}>>()

const tag = props.to ? Link : 'button'
const type = props.to ? undefined : 'button'

const state = reactive({
  loading: false,
})

const events = {
  onClick,
}

function onClick(event: MouseEvent) {
  const callback = props.onClick?.(event)
  if (callback instanceof Promise && 'then' in callback) {
    state.loading = true
    callback.finally(() => state.loading = false)
  }
}
</script>

<style>
  @import "../styles/main.css" reference;

  @layer components {
    .k-button {
      @apply inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed select-none;

      &[data-block=true] {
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
