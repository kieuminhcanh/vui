<template>
  <VDock v-bind="{ position, area, duration, isLayoutItem }">
    <VBase :tag="tag" class="v-navbar" v-bind="{ ...props, ...$attrs }">
      <div v-if="$slots.start">
        <slot name="start" />
      </div>
      <div v-if="$slots.default">
        <slot name="default" />
      </div>
      <div v-if="$slots.end">
        <slot name="end" />
      </div>
    </VBase>
  </VDock>
</template>

<script lang="ts" setup>
import { provide } from "vue";
import type { BaseProps, ButtonProps, DockProps } from "#vui/types";
import { ButtonPropsKey } from "#vui/utils/injection-keys";

export interface NavbarProps extends BaseProps, DockProps {
  position?: "top" | "bottom";
  buttonProps?: ButtonProps;
}

const {
  position = "top",
  tag = "nav",
  duration,
  area,
  isLayoutItem,
  buttonProps,
  ...props
} = defineProps<NavbarProps>();

defineOptions({
  inheritAttrs: false,
});

if (buttonProps) {
  provide(ButtonPropsKey, buttonProps);
}
</script>

<style>
@reference "../../styles/theme.css";

@layer base {
  .v-navbar {
    @apply flex items-center justify-between;

    &[data-ui~="size:xs"] {
      @apply px-1 py-0.5;
    }

    &[data-ui~="size:sm"] {
      @apply px-2 py-1;
    }

    &[data-ui~="size:md"] {
      @apply px-4 py-2;
    }

    &[data-ui~="size:lg"] {
      @apply px-8 py-4;
    }

    &[data-ui~="size:xl"] {
      @apply px-12 py-6;
    }

    &[data-ui~="size:2xl"] {
      @apply px-16 py-8;
    }

    & * {
      @apply flex space-x-2 items-center;
    }
  }
}
</style>
