<template>
  <IconifyIcon
    ui-variant="text"
    v-bind="useVuiBindObject(props, {
      defaultProps: { icon: useVuiIcon(!loading ? icon : iconLoading) },
    })"
    :class="{ 'animate-spin': loading }"
  />
</template>

<script lang="ts" setup>
import { Icon as IconifyIcon, type IconifyRenderMode } from '@iconify/vue'
import { useVuiIcon, useVuiDefaults, useVuiBindObject } from '#vui/composables'
import type { BaseBoolean, BaseIcon } from '#vui/types'

export interface IconProps {
  icon?: BaseIcon
  loading?: BaseBoolean
  iconLoading?: BaseIcon
  mode?: IconifyRenderMode
  color?: string
  flip?: 'horizontal' | 'vertical' | 'both'
  rotate?: string | number
  inline?: boolean
  height?: string | number
  width?: string | number
}

const props = withDefaults(defineProps<IconProps>(), useVuiDefaults('Icon'))
console.log(props)
</script>

<style>
  @reference "../../styles/index.css";
</style>
