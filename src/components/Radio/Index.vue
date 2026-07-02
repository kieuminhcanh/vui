<template>
  <VBaseItem tag="label" class="v-radio v-input-size" v-bind="useDataFilter(props)">
    <template #start>
      <!-- ponytail: native input (sr-only) gives keyboard + form submit + a11y for free -->
      <input
        v-model="modelValue"
        type="radio"
        class="sr-only"
        :name="name"
        :value="value"
        :disabled="disabled ? true : undefined"
      />
      <VBaseAvatar :icon="modelValue === value ? '$radioOn' : '$radioOff'" />
    </template>
    <slot />
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter } from "#vui/composables";
import type { BaseProps } from "#vui/types";

export interface RadioItem {
  text: string;
  value: string | number;
}

export interface RadioProps extends BaseProps {
  value?: string | number;
  name?: string;
  text?: string;
}

defineOptions({
  name: "Radio",
});

const { name, disabled, value, ...props } = defineProps<RadioProps>();
const modelValue = defineModel<string | number>();
</script>

<style>
@reference '../../styles/theme.css';

@layer base {
  .v-radio {
    @apply flex items-center cursor-pointer gap-2;

    &:has(input:focus-visible) {
      @apply outline-2 outline-offset-2 rounded-sm;
      outline-color: var(--vui-color, var(--color-primary));
    }

    &:has(input:disabled) {
      @apply cursor-not-allowed opacity-50;
    }
  }
}
</style>
