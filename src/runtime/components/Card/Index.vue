<template>
  <div
    class="v-card"
    v-bind="useVuiBind(props, { defaultProps: { colorContent: false, shadow }, omit: ['size'], ifProps: [[selectorActiveColor === 'all', { color, variant }]] })"
  >
    <div
      v-if="$slots.header || title || subtitle"
      class="v-card-header"
      v-bind="useVuiBind(headerProps, { defaultProps: { size }, ifProps: [[selectorActiveColor === 'header', { color, variant }]] })"
    >
      <slot name="header">
        <h2 class="v-title">
          {{ title }}
        </h2>
        <span class="v-subtitle">
          {{ subtitle }}
        </span>
      </slot>
    </div>
    <div
      v-if="$slots.media || src"
      class="v-card-media"
    >
      <slot name="media">
        <VImage
          :src="src"
          :alt="alt"
          v-bind="useVuiBind(mediaProps)"
        />
      </slot>
    </div>
    <div
      v-if="$slots.default || text"
      class="v-card-body"
      v-bind="useVuiBind(bodyProps, { defaultProps: { size }, ifProps: [[selectorActiveColor === 'body', { color, variant }]] })"
    >
      <slot>{{ text }}</slot>
    </div>
    <div
      v-if="$slots.footer"
      class="v-card-footer"
      v-bind="useVuiBind(footerProps, { defaultProps: { size }, ifProps: [[selectorActiveColor === 'footer', { color, variant }]] })"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVuiDefaults, useVuiBind } from '#vui/composables'
import type { BaseContentProps, BaseDivider, BaseProps, ImageProps } from '#vui/types'

export interface CardProps extends BaseProps, BaseContentProps, ImageProps {
  selectorActiveColor?: 'all' | 'header' | 'body' | 'footer'
  divider?: BaseDivider
  mediaProps?: ImageProps
  headerProps?: BaseProps
  bodyProps?: BaseProps
  footerProps?: BaseProps
}

const props = withDefaults(defineProps<CardProps>(), useVuiDefaults('Card'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-card {
      .v-card-body {
        @apply overflow-hidden;
      }

      &[data-ui~='size:xs'] {
        *:not(:empty) {
          @apply px-2 py-1 text-xs;
        }
      }

      &[data-ui~='size:sm'] {
        > :not(:empty) {
          @apply px-3 py-1.5;
        }
      }

      &[data-ui~='size:md'] {
        > :not(:empty) {
          @apply px-4 py-2;
        }
      }

      &[data-ui~='size:lg'] {
        > :not(:empty) {
          @apply px-5 py-3;
        }
      }

      &[data-ui~='size:xl'] {
        > :not(:empty) {
          @apply px-6 py-4;
        }
      }

      &[data-ui~='size:2xl'] {
        > :not(:empty) {
          @apply px-8 py-5;
        }
      }

      &[data-ui~='size:3xl'] {
        > :not(:empty) {
          @apply px-10 py-6;
        }
      }
    }

  }
</style>
