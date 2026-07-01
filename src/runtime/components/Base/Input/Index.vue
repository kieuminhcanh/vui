<template>
  <VBaseFormInput
    v-bind="props"
    :clearable="clearable && !!modelValue"
    @clear="modelValue = undefined"
  >
    <input
      v-model="modelValue"
      v-bind="
        useDataFilter(props, {
          pick: ['autoFocus', 'disabled', 'label', 'name', 'placeholder', 'readOnly', 'type'],
        })
      "
    />
  </VBaseFormInput>
</template>

<script lang="ts" setup>
import type { BaseInputProps } from "#vui/types";
import { useDataFilter } from "#vui/composables";

export interface InputProps extends BaseInputProps {}

const props = defineProps<InputProps>();
const modelValue = defineModel<string>();
</script>

<style>
@reference '../../../styles/theme.css';

@layer base {
}
</style>
