<template>
  <IconifyIcon
    :data-ui="useDataUi<IconProps>(props, { pick: ['size'] })"
    :icon="useVuiIcon(!props.loading ? props.icon : props.iconLoading)"
    class="v-icon v-icon-size"
    :class="{ 'animate-spin': props.loading }"
    v-bind="useDataFilter(props, { omit: ['icon', 'iconLoading', 'loading', 'size'] })"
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
  defaults?: IconProps
}

const defaultProps = withDefaults(defineProps<IconProps>(), useVuiDefaults('Icon'))
const props = defaultProps.defaults || defaultProps
console.log(props)
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;
    }
  }
</style>
