<template>
  <KTransitionSlide v-bind="{ duration, location }">
    <Sheet
      v-if="modelValue"
      :tag="tag"
      class="sidebar"
      v-bind="props"
    >
      <slot />
    </Sheet>
  </KTransitionSlide>
</template>

<script lang="ts" setup>
import type { SheetProps } from './Sheet.vue'
import Sheet from './Sheet.vue'

export interface SidebarProps extends SheetProps {
  location: 'left' | 'right'
  duration?: number | string
}

const { location = 'left', tag = 'aside', ...props } = defineProps<SidebarProps>()

const modelValue = defineModel({ default: true, type: Boolean })
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    .sidebar {
      @apply h-full w-xs;

      &[data-location="left"] {
        @apply order-first;
      }

      &[data-location="right"] {
        @apply order-last;
      }
    }

  }
</style>
