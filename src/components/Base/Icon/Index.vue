<template>
  <IconifyIcon
    :icon="getIcon(!loading ? icon : iconLoading || '$loading')"
    class="v-icon"
    :class="{ 'animate-spin': loading }"
    :data-ui="size ? `size:${size}` : undefined"
    v-bind="props"
  />
</template>

<script lang="ts" setup>
import { Icon as IconifyIcon, type IconProps as IconifyIconProps } from "@iconify/vue";

import { inject } from "vue";
import type { BaseSize, BaseIcon, VuiOptions, VuiIconItems } from "#vui/types";

export interface IconProps extends Omit<IconifyIconProps, "icon"> {
  icon?: BaseIcon;
  loading?: boolean;
  iconLoading?: BaseIcon;
  size?: false | BaseSize;
}

const { icon, iconLoading, loading, size, ...props } = defineProps<IconProps>();

const options = inject<VuiOptions>("vui:options");

function getIcon(name?: BaseIcon) {
  if (!name) return "";

  if (!options?.icons?.items) {
    return name;
  }

  const icon = options.icons.items[name as keyof VuiIconItems];
  const provider = options.icons.provider;
  return `${provider}-${icon}`;
}
</script>

<style>
@reference "../../../styles/theme.css";

@layer base {
  .v-icon {
    @apply inline text-inherit;

    path {
      transform: translateY(1px);
    }
  }
}
</style>
