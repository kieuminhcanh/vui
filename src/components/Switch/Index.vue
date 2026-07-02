<template>
  <VBaseItem
    tag="label"
    class="v-switch v-input-size"
    v-bind="useDataFilter(props)"
    :inert="loading"
  >
    <template #start>
      <input
        v-model="modelValue"
        type="checkbox"
        class="sr-only"
        :name="name"
        :disabled="disabled ? true : undefined"
      />
      <div class="v-switch-status">
        <VBaseIcon class="v-switch-num" :loading />
      </div>
    </template>
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter } from "#vui/composables";
import type { BaseColor } from "#vui/types";

export interface SwitchProps {
  name?: string;
  disabled?: boolean;
  text?: string;
  color?: BaseColor;
  loading?: boolean;
}

defineOptions({
  name: "Switch",
});

const { name, disabled, loading, ...props } = defineProps<SwitchProps>();
const modelValue = defineModel<boolean>();
</script>

<style>
@reference '../../styles/theme.css';

@layer base {
  .v-switch {
    @apply flex items-center cursor-pointer gap-2;

    .v-switch-status {
      @apply w-11 h-6 p-0.5 grid grid-cols-2 rounded-full transition-colors duration-300 ease-in-out;
      background: var(--color-gray-400);

      .v-switch-num {
        @apply transition-all w-full h-full content-[''] bg-white rounded-full;
      }
    }

    &:has(input:checked) {
      .v-switch-status {
        background: var(--vui-color, var(--color-primary));

        .v-switch-num {
          @apply translate-x-full;
        }
      }
    }

    &:has(input:focus-visible) .v-switch-status {
      @apply outline-2 outline-offset-2;
      outline-color: var(--vui-color, var(--color-primary));
    }

    &:has(input:disabled) {
      @apply cursor-not-allowed opacity-50;
    }
  }
}
</style>
