<template>
  <component :is="tag" v-bind="getBindData(props)">
    <slot />
  </component>
</template>

<script lang="ts" setup>
import { getBindData } from '../utils'

export interface SheetProps {
  rounded?: string
  shadow?: string
  size?: string
  variant?: 'text' | 'outlined' | 'solid' | 'tonal'
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'default' | string
  divider?: 'x' | 'y' | 'both'
  tag?: string
}

const { tag = 'div', ...props } = defineProps<SheetProps>()
</script>

<style lang="scss"></style>
