<template>
  <component
    :is="to || href ? Link : 'button'"
    class="v-button"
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
        v-if="startIcon || avatar || icon || loading"
        v-bind="useVuiBindObject(iconProps, {
          defaultProps: {
            loading,
            iconLoading,
            size,
            src: startAvatar || avatar,
            icon: startIcon || icon,
          },
        })"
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
import Link from '#vui/components/Link/Index.vue'
import type { BaseBoolean, BaseContentProps, BaseIcon, BaseProps, BaseEffect, LinkProps, BaseColor, AvatarProps } from '#vui/types'
import { useVuiBind, useVuiBindObject, useVuiDefaults } from '#vui/composables'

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

const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))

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
  @reference "../../styles/index.css";

  @layer base {
    .v-button {
      @apply rounded-sm inline-block space-x-1  cursor-pointer select-none;

      >* {
        @apply align-text-bottom;
      }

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
