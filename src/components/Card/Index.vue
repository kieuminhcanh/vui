<template>
  <VBase
    class="v-card"
    v-bind="{
      ...props,
      ...(selectorActiveColor === 'all' ? { color, variant } : {}),
    }"
  >
    <VBase
      v-if="$slots.header || title || subtitle"
      class="v-card-header v-base-size"
      v-bind="{
        size,
        ...headerProps,
        ...(selectorActiveColor === 'header' ? { color, variant } : {}),
      }"
    >
      <slot name="header">
        <h2 class="v-title">
          {{ title }}
        </h2>
        <span class="v-subtitle">
          {{ subtitle }}
        </span>
      </slot>
    </VBase>
    <VBase v-if="$slots.media || src" class="v-card-media">
      <slot name="media">
        <VBaseImage :src="src" :alt="alt" v-bind="mediaProps" />
      </slot>
    </VBase>
    <VBase
      v-if="$slots.default || text"
      class="v-card-body v-base-size"
      v-bind="{ size, ...bodyProps }"
    >
      <slot>{{ text }}</slot>
    </VBase>
    <VBase
      v-if="$slots.footer"
      class="v-card-footer v-base-size"
      v-bind="{
        size,
        ...footerProps,
        ...(selectorActiveColor === 'footer' ? { color, variant } : {}),
      }"
    >
      <slot name="footer" />
    </VBase>
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseContentProps, BaseDivider, BaseProps, ImageProps } from "#vui/types";

export interface CardProps extends BaseProps, BaseContentProps, ImageProps {
  direction?: "horizontal" | "vertical";
  selectorActiveColor?: "all" | "header" | "body" | "footer";
  divider?: BaseDivider;
  mediaProps?: ImageProps & { class: string };
  headerProps?: BaseProps & { class: string };
  bodyProps?: BaseProps & { class: string };
  footerProps?: BaseProps & { class: string };
}

const props = defineProps<CardProps>();
</script>

<style>
@reference "../../styles/theme.css";

@layer base {
  .v-card {
    @apply grid;

    &[direction="vertical"] {
      grid-template:
        "card-header" auto
        "card-media" auto
        "card-body" 1fr
        "card-footer" auto;
    }

    &[direction="horizontal"] {
      grid-template:
        "card-media card-header" auto
        "card-media card-body" 1fr
        "card-media card-footer" auto;
    }

    .v-card-header {
      gird-area: card-header;
    }

    .v-card-media {
      grid-area: card-media;
    }

    .v-card-body {
      grid-area: card-body;
    }

    .v-card-footer {
      grid-area: card-footer;
    }
  }
}
</style>
