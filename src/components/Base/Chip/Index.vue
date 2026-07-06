<template>
  <VBase v-if="modelValue" tag="span" class="v-chip" v-bind="{ ...props, size }">
    <VBaseAvatar v-if="startIcon" v-bind="{ ...startIcon, size }" />
    <slot>
      <span>
        {{ text }}
      </span>
    </slot>
    <VBaseAvatar v-if="endIcon" v-bind="{ ...endIcon, size }" />
    <VBaseButton
      v-if="closable"
      icon="$close"
      aspect="square"
      v-bind="buttonProps"
      @click="onClose"
    />
  </VBase>
</template>

<script lang="ts" setup>
import type { AvatarProps, BaseBoolean, BaseProps, ButtonProps } from "#vui/types";

export interface ChipProps extends BaseProps {
  text?: string;
  closable?: BaseBoolean;
  buttonProps?: ButtonProps;
  startIcon?: AvatarProps;
  endIcon?: AvatarProps;
}

const emit = defineEmits(["close"]);
// Destructure app-level props out so `props` is BaseProps only -> no leak onto
// the rendered <span> via VBase fallthrough.
const { text, closable, buttonProps, startIcon, endIcon, size, ...props } =
  defineProps<ChipProps>();

const modelValue = defineModel<boolean>({ default: true });

function onClose(e: Event) {
  modelValue.value = false;
  emit("close", e);
}
</script>

<style>
@reference '../../../styles/theme.css';

@layer base {
  .v-chip {
    @apply inline-flex items-center px-2 py-1 space-x-0.5 text-sm font-medium;

    &:has(> *:first-child:is(.v-avatar)) {
      @apply ps-0.5 py-0.5;
    }

    &:has(> *:last-child:is(.v-avatar)) {
      @apply pe-0.5 py-0.5;
    }
  }
}
</style>
