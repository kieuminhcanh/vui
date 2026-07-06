<template>
  <VBaseButton
    v-bind="props"
    @click="modelValue = value"
    :class="{
      '!bg-amber-400': modelValue === value,
    }"
  />
</template>

<script lang="ts" setup>
import type { ButtonProps } from "#vui/types";

defineOptions({
  name: "TabsItem",
});

export interface TabItemProps extends ButtonProps {
  value?: string | number;
}

defineEmits<{
  (e: "tabSelect"): void;
}>();
// Destructure `value` out so `props` is ButtonProps only -> no leak onto the button.
const { value, ...props } = defineProps<TabItemProps>();
const modelValue = defineModel<string | number>();
</script>
