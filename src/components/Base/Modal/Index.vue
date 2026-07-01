<template>
  <VBaseDrawer v-model="modelValue" v-bind="useDataFilter(props)">
    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>
    <slot />
  </VBaseDrawer>
</template>

<script lang="ts" setup>
import { useDataFilter } from "#vui/composables";
import type { DrawerProps } from "#vui/types";

export interface ModalProps extends DrawerProps {}

const props = defineProps<ModalProps>();

defineEmits(["update:modelValue"]);

const modelValue = defineModel({ type: Boolean });
</script>
