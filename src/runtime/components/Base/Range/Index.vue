<template>
  <VBaseFormInput class="v-range">
    <VRangeTrack v-bind="useDataFilter({ size, color })">
      <VRangeInput v-bind="useDataFilter({ color, min, max, step })" v-model="modelValue" />
    </VRangeTrack>
  </VBaseFormInput>
</template>

<script lang="ts" setup generic="T">
import type { BaseInputProps } from '#vui/types'
import { useDataFilter } from '#vui/composables'

export interface RangeProps extends BaseInputProps {
  min?: number
  max?: number
  step?: number
}

const { min = 0, max = 100, step = 1 } = defineProps<RangeProps>()

const modelValue = defineModel<number>()
</script>

<style>
  @reference '../../../styles/index.css';

  @layer base {
    .v-range {
      input[type=range] {
        &::-webkit-slider-runnable-track {
          @apply cursor-pointer;
        }
      }
    }
  }
</style>
