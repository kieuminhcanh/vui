<template>
  <VBaseFormInput class="v-ranges">
    <VRangeTrack v-bind="useDataFilter({ size, color })">
      <template v-for="(_, index) in modelValue" :key="index">
        <VRangeInput v-model="modelValue[index]" v-bind="useDataFilter({ color, min, max, step })" />
      </template>
      <div
        class="v-range-track-selection h-full"
        :style="{
          background: `linear-gradient(to right,transparent 0 ${Math.min(...modelValue)}%,var(--color-${color}) ${Math.min(...modelValue)}% ${Math.max(...modelValue)}%,transparent ${Math.max(...modelValue)}%)`,
        // background: `linear-gradient(to right, var(--color-${color}) ${modelValue[0]}%, var(--color-${color}) ${modelValue[1]}%, var(--color-${color}-transparent) ${modelValue[1]}%`,
        }"
      />
    </VRangeTrack>
  </VBaseFormInput>
</template>

<script lang="ts" setup generic="T">
import type { BaseInputProps } from '#vui/types'
import { useDataFilter } from '#vui/composables'

export interface RangesProps extends BaseInputProps {
  min?: number
  max?: number
  step?: number
}

withDefaults(defineProps<RangesProps>(), {
  min: 0,
  max: 100,
  step: 1,
})

const modelValue = defineModel<number[]>({ default: () => [] })
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {
    .v-ranges {
      input[type=range] {
        @apply pointer-events-none;
      }
    }
  }
</style>
