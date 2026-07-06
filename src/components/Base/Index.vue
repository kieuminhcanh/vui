<template>
  <component
    :is="tag"
    v-bind="
      useDataFilter({
        inert,
        disabled,
      })
    "
    :data-ui="dataUi"
    :style="style"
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
  BaseDivider,
  BaseTag,
} from "#vui/types";
import { computed } from "vue";
import { useDataFilter, useDataUi } from "#vui/composables";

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
  divider?: BaseDivider;
}

const {
  tag = "div",
  inert,
  disabled,
  variant,
  color,
  size,
  rounded,
  shadow,
  width,
  height,
  divider,
} = defineProps<BaseProps & { tag?: BaseTag }>();

// Props -> static data-ui tokens matched by pre-compiled [data-ui~=] rules
// (styles/variant.css, size.css, rounded.css, shadow.css). No runtime CSS.
const dataUi = computed(() =>
  useDataUi({
    variant,
    color,
    size,
    rounded,
    shadow,
    divider,
    width: typeof width === "number" ? undefined : width,
    height: typeof height === "number" ? undefined : height,
  }),
);

// Color prop -> CSS variables read by the static variant rules. Any theme
// token (`primary`) or Tailwind palette name (`amber-600`) resolves through
// `--color-*`; `--vui-on-color` is the paired surface color for `solid`.
const style = computed(() => ({
  // `default` is inverted (--color-default is a light background, not a text
  // color) and already handled by the variant fallbacks -> don't set the var.
  ...(color &&
    color !== "none" &&
    color !== "default" && {
      "--vui-color": `var(--color-${color})`,
      "--vui-on-color": `var(--color-${color}-surface, var(--color-white))`,
    }),
  // Truly arbitrary numeric width/height cannot be a static token -> inline style.
  ...(typeof width === "number" && { width: `${width}px` }),
  ...(typeof height === "number" && { height: `${height}px` }),
}));
</script>
