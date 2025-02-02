<template>
  <component
    :is="tag"
    v-bind="getBindData(props)"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { Component } from 'vue'
import type { BaseColor, BaseHeight, BaseRounded, BaseShadow, BaseSize, BaseVariant, BaseWidth } from '#vui/types'
import { getBindData } from '#vui/utils'

export interface BaseProps {
  rounded?: BaseRounded
  shadow?: BaseShadow
  size?: BaseSize
  variant?: BaseVariant
  color?: BaseColor
  width?: BaseWidth
  height?: BaseHeight
  hover?: boolean
  // [key: string]: any
}

export interface BaseElementProps extends BaseProps {
  tag?: keyof HTMLElementTagNameMap | string | Component
}

const { tag = 'div', ...props } = defineProps<BaseElementProps>()
</script>
