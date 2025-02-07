<template>
  <nav
    class="navbar"
    v-bind="useVuiBind(props)"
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
import { useVuiComponentDefaults, useVuiBind } from '#vui/composables'

export interface NavbarProps extends BaseProps { }

const props = withDefaults(defineProps<NavbarProps>(), useVuiComponentDefaults('Navbar'))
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
