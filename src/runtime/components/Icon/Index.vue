<template>
  <IconifyIcon
    :data-ui="useDataUi<IconProps>({
      size,
    })"
    :icon="useVuiIcon(!loading ? icon : iconLoading)"
    class="v-icon v-icon-size"
    :class="{ 'animate-spin': loading }"
    v-bind="useDataFilter(props, { omit: ['icon', 'iconLoading', 'loading', 'sizesize'] })"
  />
</template>

<script lang="ts" setup>
import { Icon as IconifyIcon, type IconProps as IconifyIconProps } from '@iconify/vue'
import { useVuiIcon, useDataUi, useDataFilter, useVuiDefaults } from '#vui/composables'
import type { BaseIcon, BaseSize } from '#vui/types'

export interface IconProps extends Omit<IconifyIconProps, 'icon'> {
  icon?: BaseIcon
  loading?: boolean
  iconLoading?: BaseIcon
  size?: BaseSize
}

const props = withDefaults(defineProps<IconProps>(), useVuiDefaults('Icon'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;
    }
  }
</style>
