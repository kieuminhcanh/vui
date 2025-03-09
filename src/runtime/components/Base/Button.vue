<template>
  <component
    :is="isLink ? Link : 'button'"
    class="v-button"
    :type="type"
    :data-ui="useDataUi({
      ...(isLink ? { } : { variant, block, padless, rounded }),
      color: active ? activeColor || color : color,
      size: !iconOnly ? size : undefined,
    })"
    v-bind="{
      to, href,
    }"
    :class="{ 'cursor-pointer': hasEvents }"
    @click="events.onClick"
  >
    <slot name="start">
      <VBaseAvatar
        v-if="startIcon || avatar || icon || loading"
        :loading
        v-bind="{
          iconLoading,
          size: !text && !$slots.default ? size : 'none',
          src: startAvatar || avatar,
          icon: startIcon || icon,
          ...avatarProps,
        }"
      />
    </slot>
    <slot>
      <VBaseContent v-bind="{ title, subtitle, text }" />
    </slot>
    <slot name="end">
      <VBaseAvatar
        v-if="endIcon || endAvatar"
        v-bind="{
          size: !text && !$slots.default ? size : 'none',
          src: endAvatar,
          icon: endIcon,
          ...avatarProps,
        }
        "
      />
    </slot>
  </component>
</template>

<script
  lang="ts"
  setup
>
import { useModel, computed, useAttrs } from 'vue'
import Link from '#vui/components/Link/Index.vue'
import type { BaseBoolean, BaseContentProps, BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, AvatarProps } from '#vui/types'
import { useDataUi } from '#vui/composables'

defineOptions({
  inheritAttrs: false,
})

export interface BaseButtonProps extends BaseProps, LinkProps, BaseContentProps {
  icon?: BaseIcon
  startIcon?: BaseIcon
  avatar?: string
  startAvatar?: string
  endIcon?: BaseIcon
  endAvatar?: string
  block?: BaseBoolean
  effect?: BaseEffect
  active?: boolean
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  avatarProps?: AvatarProps
  iconOnly?: boolean
  loading?: boolean
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
}

const { title, subtitle, text, icon, ...props } = defineProps<BaseButtonProps>()
const attrs = useAttrs()

const loading = useModel(props, 'loading') // defineModel<boolean>('loading')

const type = !props.to ? 'button' : undefined

const hasEvents = computed(() => Object.entries({ ...props, ...attrs }).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value))

const isLink = computed(() => props.to || props.href)

const events = {
  onClick: async (event: MouseEvent) => {
    const callbacks = Array.isArray(props.onClick) ? props.onClick : [props.onClick]

    try {
      loading.value = true
      await Promise.all(callbacks.map(fn => fn?.(event)))
    }
    finally {
      loading.value = false
    }
  },
}
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-button {
      @apply inline-flex items-center select-none gap-1;

      .v-avatar:has(svg){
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
