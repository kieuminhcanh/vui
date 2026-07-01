<template>
  <VBase
    :tag="tagName"
    class="v-base-item"
    v-bind="
      useGenerateTailwindcss({
        variant,
        rounded,
        size,
        shadow,
        inert,
        disabled,
        color: active ? activeColor || color : color,
        to,
        href,
      })
    "
    :inert="loading"
    :class="{
      'cursor-pointer': hasEvents,
      'select-text': !hasEvents,
    }"
    @click="events.onClick"
  >
    <slot name="start" v-bind="{ loading }">
      <VBaseAvatar
        v-if="avatar || icon || loading"
        v-bind="{
          src: avatar,
          icon,
          loading,
          iconLoading,
          ...avatarProps,
        }"
      />
    </slot>
    <slot v-bind="{ loading }">
      <VBaseContent
        v-if="title || subtitle || text"
        v-bind="{ title, subtitle, text, ...contentProps }"
      />
    </slot>
    <slot name="end" v-bind="{ loading }">
      <VBaseAvatar
        v-if="endIcon || endAvatar"
        v-bind="useDataFilter({ ...avatarProps, icon: endIcon, src: endAvatar, ...endButton })"
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import { computed, useAttrs } from "vue";
import type { CSSProperties } from "vue";
import Link from "./Link/Index.vue";
import { useDataFilter, useGenerateTailwindcss } from "#vui/composables";
import type {
  BaseProps,
  BaseContentProps,
  LinkProps,
  BaseEffect,
  BaseIcon,
  BaseColor,
  AvatarProps,
} from "#vui/types";

export interface BaseItemProps extends BaseProps, BaseContentProps, LinkProps {
  effect?: BaseEffect;
  active?: boolean;
  iconLoading?: BaseIcon;
  activeColor?: BaseColor;
  onClick?:
    | ((event: MouseEvent) => unknown | Promise<unknown>)
    | Array<(event: MouseEvent) => unknown | Promise<unknown>>;
  userSelect?: CSSProperties["userSelect"];
  icon?: BaseIcon;
  avatar?: string;
  button?: BaseItemProps;
  endIcon?: BaseIcon;
  endAvatar?: string;
  endButton?: BaseItemProps;
  avatarProps?: AvatarProps;
  contentProps?: BaseContentProps;
  tag?: keyof HTMLElementTagNameMap;
}

const {
  tag = "div",
  title,
  subtitle,
  text,
  avatar,
  icon,
  iconLoading,
  ...props
} = defineProps<BaseItemProps>();

const attrs = useAttrs();

const loading = defineModel<boolean>("loading");

const hasEvents = computed(() =>
  Object.entries({ ...props, ...attrs }).some(
    ([key, value]) => key.match(/^(on[A-Z]|to|href)/) && value,
  ),
);

const isLink = computed(() => Boolean(props.to || props.href));

const tagName = computed(() => (!hasEvents.value ? tag : isLink.value ? Link : "button"));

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

<style>
@reference "../../styles/theme.css";

@layer base {
  .v-base-item {
    @apply inline-flex items-center;

    .v-avatar:has(svg) {
      @apply -mb-0.5;
    }
  }
}
</style>
