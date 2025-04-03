<template>
  <div class="radio-button">
    <input
      :id="id"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="$emit('update:modelValue', value)"
    >
    <label :for="id" class="radio-label">
      <slot />
    </label>
  </div>
</template>

<script lang="ts" setup>
import { useDefaults } from '#vui/composables'

interface Props {
  modelValue: string | number
  value: string | number
  name: string
  id?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), useDefaults('RadioButton'))

defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()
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

    &:checked + .radio-label::before {
      background-color: #2196f3;
      border-color: #2196f3;
    }

    &:disabled + .radio-label {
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

  input[type="radio"]:checked + .radio-label::after {
    transform: translateY(-50%) scale(1);
  }
}
</style>
