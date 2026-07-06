<template>
  <VBase
    :tag="tagName"
    class="v-button-icon"
    v-bind="baseProps"
    :type="tagName === 'button' ? 'button' : undefined"
    :inert="loading"
    :class="{
      'cursor-pointer': hasEvents,
      'select-text': !hasEvents,
    }"
    @click="events.onClick"
  >
    <slot>
      <VBaseAvatar
        v-if="avatar || icon || loading"
        v-bind="{
          src: avatar,
          icon,
          loading,
          iconLoading,
          size,
        }"
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import { computed, useModel } from "vue";
import Link from "../Link/Index.vue";
import type { BaseColor, BaseIcon, BaseProps, LinkProps } from "#vui/types";

export interface IconProps extends BaseProps, LinkProps {
  icon?: BaseIcon;
  iconLoading?: BaseIcon;
  activeColor?: BaseColor;
  avatar?: string;
  loading?: boolean;
  active?: boolean;
  onClick?:
    | ((event: MouseEvent) => unknown | Promise<unknown>)
    | Array<(event: MouseEvent) => unknown | Promise<unknown>>;
}

const props = withDefaults(defineProps<IconProps>(), {
  rounded: "full",
});
const loading = useModel(props, "loading");

const hasEvents = computed(() =>
  Object.entries(props).some(([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value),
);
const isLink = computed(() => props.to || props.href);
const tagName = computed(() => (!hasEvents.value ? "div" : isLink.value ? Link : "button"));

// Only forward what VBase (and, when it's a link, VBaseLink) consumes. Spreading
// all of props leaks icon/loading/link flags onto the DOM element as attributes.
const baseProps = computed(() => ({
  variant: props.variant,
  color: props.active ? props.activeColor || props.color : props.color,
  rounded: props.rounded,
  size: props.size,
  shadow: props.shadow,
  disabled: props.disabled,
  ...(isLink.value && {
    to: props.to,
    href: props.href,
    target: props.target,
    replace: props.replace,
    exact: props.exact,
    custom: props.custom,
  }),
}));
const events = {
  onClick: async (event: MouseEvent) => {
    const callbacks = Array.isArray(props.onClick) ? props.onClick : [props.onClick];

    await Promise.all(
      callbacks.map((fn) => {
        const callback = fn?.(event);
        loading.value = callback instanceof Promise && "then" in callback;
        return callback;
      }),
    ).finally(() => (loading.value = false));
  },
};
</script>

<style></style>
