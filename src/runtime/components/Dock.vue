<template>
  <Teleport defer :to="to">
    <div class="dock" v-bind="useVuiBind(props)">
      <slot />
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface DockProps {
  position?: 'top' | 'bottom' | 'left' | 'right' | 'start' | 'end'
  order?: number
}

const props = withDefaults(defineProps<DockProps>(), useVuiDefaults('Dock'))

const to = computed(() => {
  switch (props.position) {
    case 'top':
    case 'bottom':
    case 'left':
    case 'right':
    case 'start':
    case 'end':
      return props.order < 0 ? '.app' : '.app-main'
    default:
      return '.app'
  }
})
console.log(props)
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .dock {
      @apply flex flex-col;
      order: v-bind('props.order');

      &[ui-position="top"] {
          @apply w-full order-first;
        }

        &[ui-position="left"] {
          @apply inline-flex order-first;
        }

        &[ui-position="right"] {
          @apply inline-flex order-last;
        }

        &[ui-position="bottom"] {
          @apply w-full shrink order-last;
        }
    }
  }
</style>
