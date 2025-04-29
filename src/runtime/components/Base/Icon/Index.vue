<template>
  <IconifyIcon
    :data-ui="useDataUi<IconProps>(props, { pick: ['size'] })"
    :icon="getIcon(!props.loading ? props.icon : props.iconLoading || '$loading')"
    class="v-icon v-icon-size"
    :class="{ 'animate-spin': props.loading }"
    v-bind="useDataFilter(props, { omit: ['icon', 'iconLoading', 'loading', 'size'] })"
  />
</template>

<script lang="ts" setup>
import { Icon as IconifyIcon, type IconProps as IconifyIconProps } from '@iconify/vue'

import { inject } from 'vue'
import { useDataUi, useDataFilter } from '#vui/composables'
import type { BaseSize, BaseIcon, VuiOptions, VuiIconItems } from '#vui/types'

export interface IconProps extends Omit<IconifyIconProps, 'icon'> {
  icon?: BaseIcon
  loading?: boolean
  iconLoading?: BaseIcon
  size?: false | BaseSize
}

const props = defineProps<IconProps>()

const options = inject<VuiOptions>('vui:options')

function getIcon(name?: BaseIcon) {
  if (!name) return ''

  if (!options?.icons?.items) {
    return name
  }

  const icon = options.icons.items[name as keyof VuiIconItems]
  const provider = options.icons.provider
  return `${provider}-${icon}`
}
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;
    }
  }
</style>
