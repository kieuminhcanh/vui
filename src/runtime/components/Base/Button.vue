<template>
  <VBase
    :tag="tagName"
    class="v-base-button"
    v-bind="useDataFilter({
      variant,
      rounded,
      size,
      color: active ? activeColor || color : color,
    }, { propsIf: [
      [isLink, { to, href }],
      [tagName==='button', { type: 'button' }],
    ] })"
    :class="{
      'cursor-pointer': hasEvents,
      'select-text': !hasEvents,
    }"

    @click="events.onClick"
  >
    <slot name="start" v-bind="{ loading }">
      <VBaseAvatar
        v-if="avatar || icon || loading"
        v-bind="{
          ...avatarProps, src: avatar, icon, loading, iconLoading,
        }"
      />
    </slot>
    <slot v-bind="{ loading }">
      <VBaseContent v-if="title|| subtitle|| text" v-bind="{ title, subtitle, text, ...contentProps }" />
    </slot>
    <slot name="end" v-bind="{ loading }">
      <VBaseAvatar
        v-if="endIcon || endAvatar"
        v-bind="{
          ...avatarProps, icon: endIcon, src: endAvatar,
        }
        "
      />
    </slot>
  </VBase>
</template>

<script
  lang="ts"
  setup
>
import { useModel, computed, useAttrs } from 'vue'
import type { CSSProperties } from 'vue'
// import Link from '#vui/components/Link/Index.vue'
import type { BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, BaseContentProps, AvatarProps } from '#vui/types'
import { useDataFilter } from '#vui/composables'

export interface BaseButtonProps extends BaseProps, LinkProps, BaseContentProps {
  effect?: BaseEffect
  active?: boolean
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  loading?: boolean
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
  userSelect?: CSSProperties['userSelect']
  icon?: BaseIcon
  avatar?: string
  endIcon?: BaseIcon
  endAvatar?: string
  avatarProps?: AvatarProps
  contentProps?: BaseContentProps
  tag?: keyof HTMLElementTagNameMap
}

const props = defineProps<BaseButtonProps>()

const attrs = useAttrs()

const loading = useModel(props, 'loading') // defineModel<boolean>('loading')

const hasEvents = computed(() => Object.entries({ ...props, ...attrs }).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value))

const isLink = computed(() => props.to || props.href)

const tagName = computed<keyof HTMLElementTagNameMap>(() => props.tag || (isLink.value ? 'a' : 'button'))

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
    .v-base-button {
      @apply inline-flex items-center gap-1;

      .v-avatar:has(svg) {
        @apply -mb-0.5;
      }

      &[data-ui~='size:none'] {
        @apply text-inherit;
      }

      &[data-ui~='size:xs'] {
        @apply text-xs px-1;
      }

      &[data-ui~='size:sm'] {
        @apply text-sm px-2;
      }

      &[data-ui~='size:md'] {
        @apply text-md px-3;
      }

      &[data-ui~='size:lg'] {
        @apply text-lg px-4 gap-1.5;
      }

      &[data-ui~='size:xl'] {
        @apply text-xl px-5 gap-2;
      }

      &[data-ui~='size:2xl'] {
        @apply text-2xl px-6 gap-2;
      }
    }
  }
</style>
