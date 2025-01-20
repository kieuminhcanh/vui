<template>
  <div class="k-card" :class="{
    [`w-${width}`]: width,
    [`rounded${`-${rounded}`}`]: rounded,
    ['divide-y']: divider,
  }">
    <div v-if="$slots.header || title || subtitle" class="k-card-header" :class="ui?.header">
      <slot name="header">
        <h2 class="title">
          {{ title }}
        </h2>
        <span class="subtitle">
          {{ subtitle }}
        </span>
      </slot>
    </div>

    <Transition name="expand-y">
      <div v-if="$slots.default" class="k-card-body" :class="ui?.body">
        <slot />
      </div>
    </Transition>
    <Transition name="expand-y">
      <div v-if="$slots.footer" class="k-card-footer" :class="ui?.footer">
        <slot name="footer" />
      </div>
    </Transition>
  </div>
</template>

<script lang="ts" setup>
  defineProps<{
    title?: string
    subtitle?: string
    width?: string | number
    rounded?: string
    divider?: boolean
    ui?: {
      header?: string
      body?: string
      footer?: string
    }
  }>()
</script>

<style>
  @import "../styles/main.css" theme(reference);

  @layer base {
    .k-card {
      @apply rounded-lg shadow;

      .k-card-header {
        &:not(:empty) {
          @apply px-4 py-2.5;
        }
      }

      .k-card-body {
        &:not(:empty) {
          @apply px-4 py-2.5 overflow-hidden;
        }
      }

      .k-card-footer {
        &:not(:empty) {
          @apply px-4 py-2.5;
        }
      }
    }

    .title {
      @apply text-lg font-medium;
    }

    .subtitle {
      @apply opacity-60;
    }
  }


</style>
