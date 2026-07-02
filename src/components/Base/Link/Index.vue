<template>
  <component :is="isExternal ? 'a' : RouterLink" v-bind="useDataFilter(props)">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { RouterLinkProps, RouteLocationRaw } from "vue-router";
import { RouterLink } from "vue-router";
import { useDataFilter } from "#vui/composables";
import type { BaseBoolean } from "#vui/types";

export interface LinkProps extends Omit<RouterLinkProps, "to"> {
  /** Route location to navigate to. Optional (unlike RouterLink) + typed manually to avoid breaking typedPages. */
  to?: RouteLocationRaw;
  /** Alias for `to`; presence marks the link as external (rendered as a raw `<a>`). */
  href?: RouteLocationRaw;
  /** Where to display the linked URL (e.g. `_blank`). */
  target?: "_blank" | "_parent" | "_self" | "_top" | (string & {}) | null;
  disabled?: BaseBoolean;
  active?: boolean;
  exact?: boolean;
}

const props = defineProps<LinkProps>();

const isExternal = computed(() =>
  Boolean(props.href || (typeof props.to === "string" && props.to.startsWith("http"))),
);
</script>

<style>
@reference "../../../styles/theme.css";

@layer base {
  a {
    @apply cursor-pointer;
  }

  .router-link-active {
    @apply bg-current/10;
  }
}
</style>
