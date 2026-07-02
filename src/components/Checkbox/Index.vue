<template>
  <VBaseItem tag="label" class="v-checkbox v-input-size" v-bind="useDataFilter(props)">
    <template #start>
      <!-- ponytail: native input (sr-only) gives keyboard + form submit + a11y for free -->
      <input
        v-model="modelValue"
        type="checkbox"
        class="sr-only"
        :name="name"
        :disabled="disabled ? true : undefined"
        :indeterminate.prop="indeterminate"
        @change="indeterminate = false"
      />
      <VBaseAvatar :icon="checkIcon" :loading="loading" />
    </template>
  </VBaseItem>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useDataFilter } from "#vui/composables";
import type { BaseContentProps, BaseIcon, BaseProps } from "#vui/types";

export interface CheckboxProps extends BaseProps, BaseContentProps {
  text?: string;
  name?: string;
  indeterminateIcon?: BaseIcon;
  loading?: boolean;
}

const { name, disabled, loading, indeterminateIcon, ...props } = defineProps<CheckboxProps>();
const modelValue = defineModel<boolean>({ default: false });
const indeterminate = defineModel<boolean>("indeterminate", { default: false });

const checkIcon = computed<BaseIcon>(() =>
  indeterminate.value
    ? indeterminateIcon || "$checkboxIndeterminate"
    : modelValue.value
      ? "$checkboxOn"
      : "$checkboxOff",
);
</script>

<style>
@reference '../../styles/theme.css';

@layer base {
  .v-checkbox {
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
