<template>
  <VBase
    v-if="modelValue"
    tag="span"
    class="v-badge v-base-size v-text-size"
    v-bind="useDataFilter(props)"
  >
    <slot
      ><span>{{ text }}</span></slot
    >
    <slot v-if="closeable" name="end">
      <VBaseButton
        v-bind="useDataFilter({ icon: iconClose, ...closeButtonProps })"
        @click="onClose"
      />
    </slot>
  </VBase>
</template>

<script lang="ts" setup>
import { useDataFilter } from "#vui/composables";
import type { BaseProps, ButtonProps } from "#vui/types";

export interface BadgeProps extends BaseProps {
  closeable?: boolean;
  iconClose?: string;
  closeButtonProps?: ButtonProps;
  text?: string;
}

const emit = defineEmits(["close"]);
const modelValue = defineModel({ type: Boolean, default: true });

const { iconClose, closeButtonProps, ...props } = defineProps<BadgeProps>();

function onClose() {
  emit("close");
  modelValue.value = false;
}
</script>

<style>
@reference '../../styles/theme.css';

@layer base {
  .v-badge {
    @apply inline-flex items-center gap-0.5 font-medium;

    .v-avatar:has(svg) {
      @apply -mb-0.5;
    }
  }
}
</style>
