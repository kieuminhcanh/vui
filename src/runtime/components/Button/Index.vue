<template>
  <VBaseButton
    v-slot="{ loading }"
    v-bind="useDataFilter({
      ...$props,
      size: !iconOnly ? size : undefined,
    })"
  >
    <slot name="start">
      <VBaseAvatar
        v-if="startIcon || avatar || icon || loading"
        v-bind="{
          iconLoading,
          loading,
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
  </VBaseButton>
</template>

<script
  lang="ts"
  setup
>
import type { AvatarProps, BaseButtonProps, BaseIcon } from '#vui/types'
import { useDataFilter, useVuiDefaults } from '#vui/composables'

export interface ButtonProps extends BaseButtonProps {
  icon?: BaseIcon
  startIcon?: BaseIcon
  avatar?: string
  startAvatar?: string
  endIcon?: BaseIcon
  endAvatar?: string
  avatarProps?: AvatarProps
  iconOnly?: boolean
}

withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
</script>
