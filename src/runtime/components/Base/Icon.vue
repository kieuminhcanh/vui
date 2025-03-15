<template>
  <IconifyIcon
    :data-ui="useDataUi<BaseIconProps>({
      size,
    })"
    :icon="useVuiIcon(!loading ? icon : iconLoading)"
    class="v-icon v-icon-size"
    :class="{ 'animate-spin': loading }"
    v-bind="useDataFilter(props)"
  />
</template>

<script
  lang="ts"
  setup
>
import { Icon as IconifyIcon, type IconProps as IconifyIconProps } from '@iconify/vue'
import { useVuiIcon, useDataUi, useDataFilter } from '#vui/composables'
import type { BaseIcon, BaseSize } from '#vui/types'

export interface BaseIconProps extends Omit<IconifyIconProps, 'icon'> {
  icon?: BaseIcon
  loading?: boolean
  iconLoading?: BaseIcon
  size?: BaseSize
}

const { icon = '$blank', iconLoading = '$loading', loading, size, ...props } = defineProps<BaseIconProps>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;
    }
  }
</style>
