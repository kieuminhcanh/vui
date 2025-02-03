<template>
  <div
    class="row"
    :data-ui="useVuiData(props, { layout })"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export type RowDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse'
export type RowWrap = 'nowrap' | 'wrap' | 'wrap-reverse'
export type RowAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch'
export type RowJustify = 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly' | 'stretch' | 'baseline' | 'normal'
export type RowLayout = 'flex' | 'grid'

export interface RowProps extends Partial<Pick<BaseProps, 'width' | 'height'>> {
  dense?: boolean
  direction?: RowDirection
  wrap?: RowWrap
  align?: RowAlign
  justify?: RowJustify
  layout?: RowLayout
}

const { layout = 'flex', ...props } = defineProps<RowProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    .row {
      @apply gap-4;

      &[data-layout='flex'] {
        @apply flex flex-row items-start;
      }

      &[data-layout='grid'] {
        @apply grid;
      }

      &[data-dense='true'] {
        @apply gap-0;
      }

      &[data-direction='row-reverse'] {
        @apply flex-row-reverse;
      }

      &[data-direction='column'] {
        @apply flex-col;
      }

      &[data-direction='column-reverse'] {
        @apply flex-col-reverse;
      }

      &[data-wrap='nowrap'] {
        @apply flex-nowrap;
      }

      &[data-wrap='wrap-reverse'] {
        @apply flex-wrap-reverse;
      }

      &[data-align='start'] {
        @apply items-start;
      }

      &[data-align='end'] {
        @apply items-end;
      }

      &[data-align='center'] {
        @apply items-center;
      }

      &[data-align='baseline'] {
        @apply items-baseline;
      }

      &[data-align='stretch'] {
        @apply items-stretch;
      }

      &[data-justify='start'] {
        @apply justify-start;
      }

      &[data-justify='end'] {
        @apply justify-end;
      }

      &[data-justify='center'] {
        @apply justify-center;
      }

      &[data-justify='between'] {
        @apply justify-between;
      }

      &[data-justify='around'] {
        @apply justify-around;
      }

      &[data-justify='evenly'] {
        @apply justify-evenly;
      }

      &[data-justify='stretch'] {
        @apply justify-stretch;
      }

      &[data-justify='baseline'] {
        @apply justify-baseline;
      }

      &[data-justify='normal'] {
        @apply justify-normal;
      }
    }
  }
</style>
