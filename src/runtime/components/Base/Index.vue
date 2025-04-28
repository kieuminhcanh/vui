<template>
  <component
    :is="tag"
    class="v-base"
    :data-ui="useDataUi(props)"
    v-bind="useDataFilter({
      inert,
      disabled,
      ...$attrs,
    })"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { Component } from 'vue'
import type { BaseColor, BaseVariant, BaseRounded, BaseSize, BaseShadow, BaseBoolean } from '#vui/types'
import { useDataUi, useDataFilter } from '#vui/composables'

export interface BaseProps {
  variant?: BaseVariant
  rounded?: BaseRounded
  size?: BaseSize
  color?: BaseColor
  shadow?: BaseShadow
  inert?: BaseBoolean
  disabled?: BaseBoolean
}

const { tag = 'div', inert, disabled, ...props } = defineProps<BaseProps & { tag?: keyof HTMLElementTagNameMap | Component }>()
</script>

<style>
  @reference "../../styles/index.css";
</style>
