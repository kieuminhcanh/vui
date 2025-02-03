<template>
  <nav
    class="navbar"
    :data-ui="useVuiData(props, { shadow, size, variant })"
  >
    <div v-if="$slots.start">
      <slot name="start" />
    </div>
    <div v-if="$slots.default">
      <slot />
    </div>
    <div v-if="$slots.end">
      <slot name="end" />
    </div>
  </nav>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface NavbarProps extends BaseProps { }

const {
  shadow = 'md',
  size = 'sm',
  variant = 'solid', ...props } = defineProps<NavbarProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .navbar {
      @apply flex items-center justify-between;

      & * {
        @apply flex items-center space-x-2 shadow-none;
      }
    }
  }
</style>
