<template>
  <VBaseItem
    class="v-radio v-input-size"
    :icon="modelValue === value ? '$radioOn' : '$radioOff'"
    v-bind="useDataFilter(props)"
    @click="modelValue = value"
  >
    <slot />
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter, useDefaults } from '#vui/composables'

export interface RadioItem {
  text: string
  value: string | number
}

export interface RadioProps {
  value?: string | number
  name?: string
  disabled?: boolean
  text?: string
}

defineOptions({
  name: 'Radio',
})

const props = withDefaults(defineProps<RadioProps>(), useDefaults('Radio'))
const modelValue = defineModel<string | number>()
</script>

<style lang="scss">
  .radio-button {
    display: inline-flex;
    align-items: center;
    cursor: pointer;

    input[type="radio"] {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;

      &:checked+.radio-label::before {
        background-color: #2196f3;
        border-color: #2196f3;
      }

      &:disabled+.radio-label {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .radio-label {
      position: relative;
      padding-left: 28px;
      cursor: pointer;
      user-select: none;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 18px;
        height: 18px;
        border: 2px solid #757575;
        border-radius: 50%;
        transition: all 0.2s ease;
      }

      &::after {
        content: '';
        position: absolute;
        left: 5px;
        top: 50%;
        transform: translateY(-50%) scale(0);
        width: 10px;
        height: 10px;
        background-color: white;
        border-radius: 50%;
        transition: transform 0.2s ease;
      }
    }

    input[type="radio"]:checked+.radio-label::after {
      transform: translateY(-50%) scale(1);
    }
  }
</style>
