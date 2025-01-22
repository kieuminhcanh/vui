<template>
  <div
    class="card"
    :data-rounded="rounded"
    :data-divider="divider"
    :data-shadow="shadow"
    :data-size="size"
    :data-variant="variant"
    :data-color="selectorActiveColor === 'all' ? color : undefined"
  >
    <div
      v-if="$slots.header || title || subtitle"
      class="card-header"
      :class="ui?.header"
      :data-variant="variant"
      :data-color="selectorActiveColor === 'header' ? color : undefined"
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
      :data-color="selectorActiveColor === 'body' ? color : undefined"
    >
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="card-footer"
      :class="ui?.footer"
      :data-color="selectorActiveColor === 'footer' ? color : undefined"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const { rounded = 'sm', shadow = 'sm', size = 'sm', selectorActiveColor = 'all', divider = 'y' } = defineProps<{
  title?: string
  subtitle?: string
  width?: string | number
  rounded?: string
  divider?: 'x' | 'y'
  shadow?: string
  size?: string
  variant?: string
  color?: string
  selectorActiveColor?: 'all' | 'header' | 'body' | 'footer'
  ui?: {
    header?: string
    body?: string
    footer?: string
  }
}>()
</script>

<style>
  @import "../styles/main.css" reference;

  @layer base {
    .card {

      .card-body {
        @apply overflow-hidden;
      }

      &[data-size='xs'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-2 py-1 text-xs;
          }
        }

      }

      &[data-size='sm'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-3 py-1.5;
          }
        }
      }

      &[data-size='md'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-4 py-2;
          }
        }
      }

      &[data-size='lg'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-5 py-3;
          }
        }
      }

      &[data-size='xl'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-6 py-4;
          }
        }
      }

      &[data-size='2xl'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-8 py-5;
          }
        }
      }

      &[data-size='3xl'] {

        .card-header,
        .card-body,
        .card-footer {
          &:not(:empty) {
            @apply px-10 py-6;
          }
        }
      }

    }
  }
</style>
