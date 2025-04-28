<template>
  <input
    v-model.number="modelValue"
    v-bind="{ min, max, step, ...$attrs }"
    type="range"
    class="v-range-input"
    aria-label="Search"
  >

  <output class="v-range-thumb-label">
    {{ modelValue }}
  </output>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { BaseColor } from '#vui/types'

export interface RangeThumbProps {
  color?: BaseColor
  min?: number
  max?: number
  step?: number
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<RangeThumbProps>(), {
  min: 0,
  max: 100,
  step: 1,
})
const modelValue = defineModel<number>()

const percentage = computed(() => {
  if (props.max === props.min || !modelValue.value) return 0
  return Number(((modelValue.value - props.min) * 100) / (props.max - props.min))
})
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {
    .v-range-track {

      &[data-ui~="size:xs"] {
        ::-webkit-slider-thumb {
          @apply h-3 w-3;
        }

        .v-range-thumb-label {
          @apply text-xs -top-2;
          left: v-bind("`calc(${percentage}% + (${6 - percentage * 0.12}px))`");
        }
      }

      &[data-ui~="size:sm"] {
        ::-webkit-slider-thumb {
          @apply h-4 w-4;
        }

        .v-range-thumb-label {
          @apply text-sm -top-2.5;
          left: v-bind("`calc(${percentage}% + (${8 - percentage * 0.16}px))`");
        }
      }

      &[data-ui~="size:md"] {
        ::-webkit-slider-thumb {
          @apply h-5 w-5;
        }

        .v-range-thumb-label {
          @apply text-md -top-3;
          left: v-bind("`calc(${percentage}% + (${10 - percentage * 0.20}px))`");
        }
      }

      &[data-ui~="size:lg"] {
        ::-webkit-slider-thumb {
          @apply h-6 w-6;
        }

        .v-range-thumb-label {
          @apply text-lg -top-3.5;
          left: v-bind("`calc(${percentage}% + (${12 - percentage * 0.24}px))`");
        }
      }

      &[data-ui~="size:xl"] {
        ::-webkit-slider-thumb {
          @apply h-7 w-7;
        }

        .v-range-thumb-label {
          @apply text-xl -top-4;
          left: v-bind("`calc(${percentage}% + (${14 - percentage * 0.28}px))`");
        }
      }

      &[data-ui~="size:2xl"] {
        ::-webkit-slider-thumb {
          @apply h-8 w-8;
        }

        .v-range-thumb-label {
          @apply text-2xl -top-4.5;
          left: v-bind("`calc(${percentage}% + (${16 - percentage * 0.32}px))`");
        }
      }

      .v-range-thumb-label {
        @apply absolute -translate-y-full -translate-x-1/2;
        @apply font-semibold py-0.5 px-2 text-white;
        @apply shadow-md text-center rounded-md;

        background-color: v-bind("'var(--color-' + props.color + ')'");

        &::before {
          @apply absolute w-1 h-1 left-1/2 -translate-1/2 bottom-0.5 translate-y-full rotate-45;
          border-width: 0 3px 3px 0;
          border-color: v-bind("'var(--color-' + props.color + ')'");
          content: '';
        }
      }

      input[type=range] {
        @apply appearance-none absolute inset-0;

        &::-webkit-slider-thumb {
          @apply appearance-none rounded-full shadow-lg cursor-grab;
          pointer-events: all;
          background-color: v-bind("'var(--color-' + props.color + ')'");

        }

        &::-webkit-slider-thumb:hover {
          @apply ring-4 ring-gray-300;
        }

        &::-moz-range-thumb {
          @apply appearance-none w-5 h-5 bg-amber-500 rounded-full shadow-lg cursor-pointer;
          pointer-events: all;
        }

        &::-moz-range-thumb:hover {
          @apply bg-amber-800;
        }

        &::-webkit-slider-thumb:active {
          @apply ring-4 ring-gray-400;
        }
      }
    }
  }
</style>
