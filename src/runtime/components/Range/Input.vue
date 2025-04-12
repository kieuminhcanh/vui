<template>
  <input
    v-model.number="modelValue"
    v-bind="{ min, max, step, ...$attrs }"
    type="range"
    class="v-range-input"
    :data-ui="useDataUi({ size })"
    aria-label="Search"
  >
  <output class="v-range-thumb-label" :style="bubbleStyle">
    {{ modelValue }}
  </output>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { BaseSize } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface RangeThumbProps {
  size?: BaseSize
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

const bubbleStyle = computed(() => {
  return {
    left: `calc(${percentage.value}% + (${8 - percentage.value * 0.15}px))`,
  }
})
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-range-track {

      .v-range-thumb-label {
        @apply absolute -top-2 left-0 -translate-x-1/2 -translate-y-full;
        @apply font-semibold bg-inherit text-white;
        @apply rounded py-0.5 px-2 shadow-md;
      }

      input[type=range] {
        @apply appearance-none absolute w-full;

        &::-webkit-slider-thumb {
          @apply appearance-none w-5 h-5 bg-amber-500 rounded-full shadow-lg cursor-grab;
          pointer-events: all;
        }

        &::-webkit-slider-thumb:hover {
          @apply bg-amber-800;
        }

        &::-moz-range-thumb {
          @apply appearance-none w-5 h-5 bg-amber-500 rounded-full shadow-lg cursor-pointer;
          pointer-events: all;
        }

        &::-moz-range-thumb:hover {
          @apply bg-amber-800;
        }

        &::-webkit-slider-thumb:active {
          @apply ring-2 ring-red-500;
        }
      }
    }
  }
</style>
