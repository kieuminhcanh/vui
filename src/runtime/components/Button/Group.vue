<template>
  <div class="v-button-group" :data-ui="useDataUi({ direction, divider })">
    <template v-for="vslot in $slots.default?.()" :key="vslot.uid">
      <component :is="vslot" v-bind="props" />
    </template>
  </div>
</template>

<script lang="ts" setup>
import { useVuiDefaults, useDataUi } from '#vui/composables'
import type { BaseDivider, ButtonProps } from '#vui/types'

export interface ButtonGroupProps extends ButtonProps {
  direction?: 'horizontal' | 'vertical'
  divider?: BaseDivider
}

const props = withDefaults(defineProps<ButtonGroupProps>(), useVuiDefaults('ButtonGroup'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-button-group {
      @apply inline-flex flex-row flex-nowrap;

      &[data-ui~="direction:vertical"] {
        flex-direction: column;

        &>* {
          @apply rounded-none;

          &:first-child {
            @apply rounded-t-lg border-b-0;
          }

          &:last-child {
            @apply rounded-b-lg border-t-0;
          }
        }
      }

      &:not([data-ui~="direction:vertical"])>* {
        @apply rounded-none;

        &:first-child {
          @apply rounded-l-lg border-r-0;
        }

        &:last-child {
          @apply rounded-r-lg border-l-0;
        }
      }
    }

  }
</style>
