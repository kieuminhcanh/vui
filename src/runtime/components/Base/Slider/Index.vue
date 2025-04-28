<template>
  <VBaseFormInput class="v-range">
    <input
      v-model.number="modelValue"
      type="range"
      :min="min"
      :max="max"
      :step="step"
    >
    <output
      class="bubble"
      :style="bubbleStyle"
    >
      <span>
        {{ modelValue }}
      </span>

    </output>
  </VBaseFormInput>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { BaseInputProps } from '#vui/types'

interface SliderProps extends BaseInputProps {
  min?: number
  max?: number
  step?: number
}

const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
})

const modelValue = defineModel<number>({ default: 0 })

const percentage = computed(() => {
  if (props.max === props.min) return 0
  return Number(((modelValue.value - props.min) * 100) / (props.max - props.min))
})

const bubbleStyle = computed(() => {
  return {
    left: `calc(${percentage.value}% + (${8 - percentage.value * 0.15}px))`,
  }
})
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {
    .v-range{
      @apply relative;

      .bubble{
        @apply absolute -top-0.5 left-0 -translate-x-1/2 -translate-y-full;
        @apply font-semibold bg-blue-500 text-white;
        @apply rounded py-0.5 px-2 shadow-md;
        @apply transition-all duration-200 ease-in-out;
      }
    }
  }
</style>
