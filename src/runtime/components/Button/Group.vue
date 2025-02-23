<template>
  <div class="v-button-group" v-bind="useVuiBind(props, { pick: ['direction', 'divider'] })">
    <buttons />
  </div>
</template>

<script lang="ts" setup>
import { h } from 'vue'
import { useVuiSlotChildren, useVuiDefaults, useVuiBind } from '#vui/composables'
import type { BaseDivider, ButtonProps } from '#vui/types'

export interface ButtonGroupProps extends ButtonProps {
  direction?: 'horizontal' | 'vertical'
  divider?: BaseDivider
}

const props = withDefaults(defineProps<ButtonGroupProps>(), useVuiDefaults('ButtonGroup'))

const children = useVuiSlotChildren()

const buttons = () => children.map(item => h(item, {
  ...props,
  class: 'button',
}))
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
            @apply rounded-t-lg;
          }

          &:last-child {
            @apply rounded-b-lg;
          }
        }
      }

      &:not([data-ui~="direction:vertical"])>* {
        @apply rounded-none;

        &:first-child {
          @apply rounded-l-lg;
        }

        &:last-child {
          @apply rounded-r-lg;
        }
      }
    }

  }
</style>
