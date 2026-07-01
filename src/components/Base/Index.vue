<template>
  <component
    :is="tag"
    v-bind="
      useDataFilter({
        inert,
        disabled,
      })
    "
    :class="{
      [`variant-${variant}-${color}`]: variant && color,
      [`size-${size}`]: size,
      [`rounded-${rounded}`]: rounded,
      [`shadow-${shadow}`]: shadow,
      [`w-${width}`]: width,
      [`h-${height}`]: height,
    }"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type {
  BaseColor,
  BaseVariant,
  BaseRounded,
  BaseSize,
  BaseShadow,
  BaseBoolean,
  BaseWidth,
  BaseTag,
} from "#vui/types";
import { useDataFilter } from "#vui/composables";

export interface BaseProps {
  variant?: BaseVariant;
  rounded?: BaseRounded;
  size?: BaseSize;
  color?: BaseColor;
  shadow?: BaseShadow;
  inert?: BaseBoolean;
  disabled?: BaseBoolean;
  width?: BaseWidth;
  height?: BaseWidth;
}

const { tag = "div", inert, disabled } = defineProps<BaseProps & { tag?: BaseTag }>();
</script>

<style>
@reference "../../styles/theme.css";
</style>
