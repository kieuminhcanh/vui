<template>
  <component
    :is="isLink ? Link : 'button'"
    class="v-button"
    :type="type"
    :data-ui="useDataUi({
      variant,
      padless,
      rounded,
      size,
      color: active ? activeColor || color : color,
    })"
    v-bind="useDataFilter({
      to, href,
    })"
    :style="{ userSelect }"
    :class="{ 'cursor-pointer': hasEvents }"
    @click="events.onClick"
  >
    <slot v-bind="{ loading }" />
  </component>
</template>

<script
  lang="ts"
  setup
>
import { useModel, computed, useAttrs } from 'vue'
import type { CSSProperties } from 'vue'
import Link from '#vui/components/Link/Index.vue'
import type { BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, BaseContentProps } from '#vui/types'
import { useDataUi, useDataFilter } from '#vui/composables'

export interface BaseButtonProps extends BaseProps, LinkProps, BaseContentProps {
  effect?: BaseEffect
  active?: boolean
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  loading?: boolean
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
  userSelect?: CSSProperties['userSelect']
}

const { ...props } = defineProps<BaseButtonProps>()
const attrs = useAttrs()

const loading = useModel(props, 'loading') // defineModel<boolean>('loading')

const type = !props.to ? 'button' : undefined

const hasEvents = computed(() => Object.entries({ ...props, ...attrs }).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value))

const isLink = computed(() => props.to || props.href)

const events = {
  onClick: async (event: MouseEvent) => {
    const callbacks = Array.isArray(props.onClick) ? props.onClick : [props.onClick]

    await Promise.all(callbacks.map((fn) => {
      const callback = fn?.(event)
      loading.value = callback instanceof Promise && 'then' in callback
      return callback
    })).finally(() => loading.value = false)
  },
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-button {
      @apply inline-flex items-center gap-1;

      .v-avatar:has(svg) {
        @apply -mb-0.5;
      }

      &[data-ui~='size:none'] {
        @apply text-inherit;
      }

      &[data-ui~='size:xs'] {
        @apply h-6 text-xs px-2;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 text-sm px-3;
      }

      &[data-ui~='size:md'] {
        @apply h-10 text-md px-4 gap-1.5;
      }

      &[data-ui~='size:lg'] {
        @apply h-12 text-lg px-5 gap-1.5;
      }

      &[data-ui~='size:xl'] {
        @apply h-14 text-xl px-6 gap-2;
      }

      &[data-ui~='size:2xl'] {
        @apply h-16 text-2xl px-7 gap-2;
      }
    }
  }
</style>
