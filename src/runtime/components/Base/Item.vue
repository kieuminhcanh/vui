<template>
  <VBase
    :tag="tagName"
    class="v-base-item"
    v-bind="useDataFilter({
      variant,
      rounded,
      size,
      disabled,
      color: active ? activeColor || color : color,
    }, {
      propsIf: [
        [isLink, { to, href }],
        [tagName === 'button', { type: 'button' }],
      ],
    })"
    :inert="loading"
    :class="{
      'cursor-pointer': hasEvents,
      'select-text': !hasEvents,
    }"
    @click="events.onClick"
  >
    <slot name="start" v-bind="{ loading }">
      <VAvatar
        v-if="avatar || icon || loading"
        v-bind="useWithoutDefaults('Avatar', {
          ...avatarProps, src: avatar, icon, loading, iconLoading,
        })"
      />
    </slot>
    <slot v-bind="{ loading }">
      <VBaseContent v-if="title || subtitle || text" v-bind="{ title, subtitle, text, ...contentProps }" />
    </slot>
    <slot name="end" v-bind="{ loading }">
      <VAvatar
        v-if="endIcon || endAvatar"
        :defaults="{
          ...avatarProps, icon: endIcon, src: endAvatar, ...endButton,
        }
        "
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import { useModel, computed, useAttrs } from 'vue'
import type { CSSProperties } from 'vue'
import Link from '../Link/Index.vue'
import type { BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, BaseContentProps, AvatarProps } from '#vui/types'
import { useDataFilter, useWithoutDefaults } from '#vui/composables'

export interface BaseItemProps extends BaseProps, BaseContentProps, LinkProps {
  effect?: BaseEffect
  active?: boolean
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  loading?: boolean
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
  userSelect?: CSSProperties['userSelect']
  icon?: BaseIcon
  avatar?: string
  button?: BaseItemProps
  endIcon?: BaseIcon
  endAvatar?: string
  endButton?: BaseItemProps
  avatarProps?: AvatarProps
  contentProps?: BaseContentProps
  tag?: keyof HTMLElementTagNameMap
}

const { tag = 'div', title, subtitle, text, avatar, icon, iconLoading, ...props } = defineProps<BaseItemProps>()

const attrs = useAttrs()

const loading = useModel(props, 'loading') // defineModel<boolean>('loading')

const hasEvents = computed(() => Object.entries({ ...props, ...attrs }).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value))

const isLink = computed(() => props.to || props.href)

const tagName = computed(() => !hasEvents.value ? tag : (isLink.value ? Link : 'button'))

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
    .v-base-item {
      @apply inline-flex items-center gap-1;

      .v-avatar:has(svg) {
        @apply -mb-0.5;
      }
    }
  }
</style>
