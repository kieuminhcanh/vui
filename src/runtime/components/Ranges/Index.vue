<template>
  <VBaseInput class="v-ranges">
    <VRangeTrack>
      <template v-for="(_, index) in modelValue" :key="index">
        <VRangeInput v-model="modelValue[index]" :min="min" :max="max" :step="step" />
      </template>
    </VRangeTrack>
  </VBaseInput>
</template>

<script lang="ts" setup generic="T">
import type { BaseInputProps } from '#vui/types'

interface RangeProps extends BaseInputProps {
  min?: number
  max?: number
  step?: number
}

withDefaults(defineProps<RangeProps>(), {
  min: 0,
  max: 100,
  step: 1,
})

const modelValue = defineModel<number[]>({ default: () => [] })
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-ranges {
      input[type=range] {
        @apply pointer-events-none;
      }
    }
  }
</style>
