<template>
  <IconifyIcon
    v-bind="useVuiBind(props, { defaultProps: { class: $attrs.class }, pick: ['size'] })"
    :icon="useVuiIcon(!loading ? icon : iconLoading)"
    class="v-icon"
    :class="{ 'animate-spin': loading }"
  />
</template>

<script
  lang="ts"
  setup
>
import { Icon as IconifyIcon, type IconifyRenderMode, type IconProps as IconifyIconProps } from '@iconify/vue'
import { useVuiIcon, useVuiDefaults, useVuiBindObject, useVuiBind } from '#vui/composables'
import type { BaseBoolean, BaseIcon, BaseSize } from '#vui/types'

export interface IconProps extends IconifyIconProps {
  icon: string
  loading?: boolean
  iconLoading?: BaseIcon
  size?: BaseSize
}

const { icon = '$blank', iconLoading = '$loading', ...props } = defineProps<IconProps>()
defineOptions({
  inheritAttrs: false,
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;

      &[data-ui~='size:xs'] {
        @apply h-6 w-6;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 w-8;
      }

      &[data-ui~='size:md'] {
        @apply h-10 w-10;
      }

      &[data-ui~='size:lg'] {
        @apply h-14 w-14;
      }

      &[data-ui~='size:xl'] {
        @apply h-18 w-18;
      }

      &[data-ui~='size:2xl'] {
        @apply h-24 w-24;
      }
    }
  }
</style>
