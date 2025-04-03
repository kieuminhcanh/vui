<template>
  <VBase
    :tag="tagName"
    class="v-base-item"
    v-bind="useDataFilter({
      variant,
      rounded,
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
    <slot>
      <VAvatar
        v-if="avatar || icon || loading"
        v-bind="useWithoutDefaults('Avatar', {
          src: avatar, icon, loading, iconLoading, size,
        })"
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import { computed, useModel } from 'vue'
import Link from '../Link/Index.vue'
import type { BaseColor, BaseIcon, BaseProps, LinkProps } from '#vui/types'
import { useDataFilter, useDefaults, useWithoutDefaults } from '#vui/composables'

export interface ButtonIconProps extends BaseProps, LinkProps {
  icon?: BaseIcon
  iconLoading?: BaseIcon
  activeColor?: BaseColor
  avatar?: string
  loading?: boolean
  active?: boolean
  onClick?: ((event: MouseEvent) => unknown | Promise<unknown>) | Array<((event: MouseEvent) => unknown | Promise<unknown>)>
}

const props = withDefaults(defineProps<ButtonIconProps>(), useDefaults('ButtonIcon'))
const loading = useModel(props, 'loading')

const hasEvents = computed(() => Object.entries(props).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value))
const isLink = computed(() => props.to || props.href)
const tagName = computed(() => !hasEvents.value ? 'div' : (isLink.value ? Link : 'button'))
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

<style lang="scss">

</style>
