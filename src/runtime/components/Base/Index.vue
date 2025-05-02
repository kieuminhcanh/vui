<template>
  <component
    :is="tag"
    v-bind="useDataFilter({
      inert,
      disabled,
    })"
    :class="{
      [`variant-${variant}-${color}`]: variant && color,
      [`size-${size}`]: size,
      [`rounded-${rounded}`]: rounded,
      [`shadow-${shadow}`]: shadow,
    }"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { Component } from 'vue'
import type { BaseColor, BaseVariant, BaseRounded, BaseSize, BaseShadow, BaseBoolean } from '#vui/types'
import { useDataFilter } from '#vui/composables'

export interface BaseProps {
  variant?: BaseVariant
  rounded?: BaseRounded
  size?: BaseSize
  color?: BaseColor
  shadow?: BaseShadow
  inert?: BaseBoolean
  disabled?: BaseBoolean
}

const { tag = 'div', inert, disabled } = defineProps<BaseProps & { tag?: keyof HTMLElementTagNameMap | Component }>()
</script>

<style>
  @reference "../../styles/index.css";
</style>
