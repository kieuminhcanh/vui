<template>
  <component
    :is="to || href ? Link : 'button'"
    class="button"
    :type="type"
    v-bind="useVuiBind(props, {
      defaultProps: events,
      ifProps: [
        [active, { color: activeColor || color }],
      ],
    })"
  >
    <slot name="start">
      <VAvatar
        v-if="startIcon || avatar || icon"
        v-bind="useVuiBindObject(iconProps, {
          defaultProps: {
            size,
            src: startAvatar || avatar,
            icon: loading ? iconLoading : startIcon || icon,
          },
        })"
        :class="{ 'animate-spin': loading }"
      />
    </slot>
    <slot>
      <VBaseContent v-bind="{ title, subtitle, text }" />
    </slot>
    <slot name="end">
      <VAvatar
        v-if="endIcon || endAvatar"
        v-bind="useVuiBindObject(iconProps, {
          defaultProps: {
            size,
            src: endAvatar,
            icon: endIcon,
          },
        })

        "
      />
    </slot>
  </component>
</template>

<script lang="ts" setup>
import Link from '#vui/components/Link.vue'
import type { BaseBoolean, BaseContentProps, BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, AvatarProps } from '#vui/types'
import { useVuiBind, useVuiBindObject, useVuiComponentDefaults } from '#vui/composables'

defineEmits(['click'])

export interface ButtonProps extends BaseProps, LinkProps, BaseContentProps {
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
  iconProps?: AvatarProps
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}

const props = withDefaults(defineProps<ButtonProps>(), useVuiComponentDefaults('Button'))

const loading = defineModel<boolean>('loading')

const type = !props.to ? 'button' : undefined

const events = {
  onClick: (event: MouseEvent) => {
    const callback = props.onClick?.(event)
    if (callback instanceof Promise && 'then' in callback) {
      loading.value = true
      callback.finally(() => loading.value = false)
    }
  },
}
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .button {
      @apply rounded-sm inline-flex space-x-1 items-center cursor-pointer select-none;

      &[ui-size='xs'] {
        @apply text-xs;
      }

      &[ui-size='sm'] {
        @apply text-sm;
      }

      &[ui-size='md'] {
        @apply text-base;
      }

      &[ui-size='lg'] {
        @apply text-lg;
      }

      &[ui-size='xl'] {
        @apply text-xl;
      }

      &[ui-size='2xl'] {
        @apply text-2xl;
      }
    }
  }
</style>
