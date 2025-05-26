<template>
  <VBase class="v-row" v-bind="props">
    <slot />
  </VBase>
</template>

<script lang="ts" setup>
import type { BaseBoolean } from '#vui/types'

export type RowDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse'
export type RowWrap = 'nowrap' | 'wrap' | 'wrap-reverse'
export type RowAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch'
export type RowJustify = 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly' | 'stretch' | 'baseline' | 'normal'
export type RowLayout = 'flex' | 'grid'

export interface RowProps {
  dense?: BaseBoolean
  direction?: RowDirection
  wrap?: RowWrap
  align?: RowAlign
  justify?: RowJustify
  layout?: RowLayout
}

const props = defineProps<RowProps>()
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .v-row {
      @apply gap-4;

      &[layout='flex'] {
        @apply flex;

        &[direction='row'] {
          @apply *:flex-1;
        }

        &[direction='row-reverse'] {
          @apply flex-row-reverse;
        }

        &[direction='column'] {
          @apply flex-col;
        }

        &[direction='column-reverse'] {
          @apply flex-col-reverse;
        }
      }

      &[layout='grid'] {
        @apply grid;
      }

      &[dense='true'] {
        @apply gap-0;
      }

      &[wrap='nowrap'] {
        @apply flex-nowrap;
      }

      &[wrap='wrap-reverse'] {
        @apply flex-wrap-reverse;
      }

      &[align='start'] {
        @apply items-start;
      }

      &[align='end'] {
        @apply items-end;
      }

      &[align='center'] {
        @apply items-center;
      }

      &[align='baseline'] {
        @apply items-baseline;
      }

      &[align='stretch'] {
        @apply items-stretch;
      }

      &[justify='start'] {
        @apply justify-start;
      }

      &[justify='end'] {
        @apply justify-end;
      }

      &[justify='center'] {
        @apply justify-center;
      }

      &[justify='between'] {
        @apply justify-between;
      }

      &[justify='around'] {
        @apply justify-around;
      }

      &[justify='evenly'] {
        @apply justify-evenly;
      }

      &[justify='stretch'] {
        @apply justify-stretch;
      }

      &[justify='baseline'] {
        @apply justify-baseline;
      }

      &[justify='normal'] {
        @apply justify-normal;
      }
    }
  }
</style>
