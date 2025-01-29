<template>
  <KSheet
    class="navbar"
    v-bind="props"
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
  </KSheet>
</template>

<script lang="ts" setup>
import type { SheetProps } from './Sheet.vue'

export interface NavbarProps extends SheetProps { }

const props = withDefaults(defineProps<NavbarProps>(), {
  tag: 'nav',
  shadow: 'md',
  size: 'sm',
  variant: 'solid',
})
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .navbar {
      @apply flex items-center justify-between;

      & * {
        @apply flex items-center space-x-2 shadow-none;
      }
    }
  }
</style>
