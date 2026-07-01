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

interface NuxtLinkProps extends Omit<RouterLinkProps, "to"> {
  /**
   * Route Location the link should navigate to when clicked on.
   */
  to?: RouteLocationRaw; // need to manually type to avoid breaking typedPages
  /**
   * An alias for `to`. If used with `to`, `href` will be ignored
   */
  href?: NuxtLinkProps["to"];
  /**
   * Forces the link to be considered as external (true) or internal (false). This is helpful to handle edge-cases
   */
  external?: boolean;
  /**
   * Where to display the linked URL, as the name for a browsing context.
   */
  target?: "_blank" | "_parent" | "_self" | "_top" | (string & {}) | null;
  /**
   * A rel attribute value to apply on the link. Defaults to "noopener noreferrer" for external links.
   */
  rel?: "noopener" | "noreferrer" | "nofollow" | "sponsored" | "ugc" | (string & {}) | null;
  /**
   * If set to true, no rel attribute will be added to the link
   */
  noRel?: boolean;
  /**
   * A class to apply to links that have been prefetched.
   */
  prefetchedClass?: string;
  /**
   * When enabled will prefetch middleware, layouts and payloads of links in the viewport.
   */
  prefetch?: boolean;
  /**
   * Allows controlling when to prefetch links. By default, prefetch is triggered only on visibility.
   */
  prefetchOn?:
    | "visibility"
    | "interaction"
    | Partial<{
        visibility: boolean;
        interaction: boolean;
      }>;
  /**
   * Escape hatch to disable `prefetch` attribute.
   */
  noPrefetch?: boolean;
}

export interface LinkProps extends NuxtLinkProps {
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
