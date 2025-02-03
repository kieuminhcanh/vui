<template>
  <div
    class="card"
    :data-ui="useVuiDataIf(props, { rounded, shadow, divider }, [selectorActiveColor==='all', { color, variant }])"
  >
    <div
      v-if="$slots.header || title || subtitle"
      class="card-header"
      :class="ui?.header"
      :data-ui="useVuiDataIf({}, { size }, [selectorActiveColor === 'header', { color, variant }])"
    >
      <slot name="header">
        <h2 class="title">
          {{ title }}
        </h2>
        <span class="subtitle">
          {{ subtitle }}
        </span>
      </slot>
    </div>
    <div
      v-if="$slots.default"
      class="card-body"
      :class="ui?.body"
      :data-ui="useVuiDataIf({}, { size }, [selectorActiveColor === 'body', { color, variant }])"
    >
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="card-footer"
      :class="ui?.footer"
      :data-ui="useVuiDataIf({}, { size }, [selectorActiveColor === 'footer', { color, variant }])"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVuiDataIf } from '#vui/composables'
import type { BaseContentProps, BaseDivider, BaseProps } from '#vui/types'

export interface CardProps extends BaseProps, BaseContentProps {
  selectorActiveColor?: 'all' | 'header' | 'body' | 'footer'
  divider?: BaseDivider
  ui?: {
    header?: string
    body?: string
    footer?: string
  }
}

const { rounded = 'sm', shadow = 'sm', size = 'sm', selectorActiveColor = 'all', divider = 'y', variant = 'tonal', ...props } = defineProps<CardProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .card {
      .card-body {
        @apply overflow-hidden;
      }

      &[data-ui~='size-xs'] {
        *:not(:empty) {
          @apply px-2 py-1 text-xs;
        }
      }

      &[data-ui~='size-sm'] {
        > :not(:empty) {
          @apply px-3 py-1.5;
        }
      }

      &[data-ui~='size-md'] {
        > :not(:empty) {
          @apply px-4 py-2;
        }
      }

      &[data-ui~='size-lg'] {
        > :not(:empty) {
          @apply px-5 py-3;
        }
      }

      &[data-ui~='size-xl'] {
        > :not(:empty) {
          @apply px-6 py-4;
        }
      }

      &[data-ui~='size-2xl'] {
        > :not(:empty) {
          @apply px-8 py-5;
        }
      }

      &[data-ui~='size-3xl'] {
        > :not(:empty) {
          @apply px-10 py-6;
        }
      }
    }

  }
</style>
