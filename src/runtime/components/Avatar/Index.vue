<template>
  <div
    class="avatar"
    :data-ui="useVuiData(props, { size, rounded })"
  >
    <component
      :is="icon ? KIcon : src ? 'img' : 'span'"
      v-bind="{ alt, src, icon }"
      :style="{
        '--avatar-size': `calc(var(--text-${size}) * 1.5)`,
      }"
    >
      <slot>{{ text }}</slot>
    </component>
  </div>
</template>

<script lang="ts" setup>
import KIcon from '../Icon.vue'
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: string
  alt?: string
  text?: string
}

const { rounded = 'full', size = 'sm', ...props } = defineProps<AvatarProps>()
</script>

<style>
  @reference "../../styles/index.css";

  .avatar {
    @apply p-0 inline-flex bg-default-surface/5 overflow-hidden;

    >* {
      @apply w-full h-full flex items-center justify-center text-(length:--avatar-size);
    }

    &:has(>svg),
    &:has(>span) {
      @apply p-2.5;
    }

    img {
      @apply object-cover;
    }

    /*
   * SIZE
   */
    &[data-ui~="size-xs"] {
      @apply w-6 h-6;
    }

    &[data-ui~="size-sm"] {
      @apply w-8 h-8;
    }

    &[data-ui~="size-md"] {
      @apply w-10 h-10;
    }

    &[data-ui~="size-lg"] {
      @apply w-12 h-12;
    }

    &[data-ui~="size-xl"] {
      @apply w-16 h-16;
    }

    &[data-ui~="size-2xl"] {
      @apply w-20 h-20;
    }

    &[data-ui~="size-3xl"] {
      @apply w-24 h-24;
    }
  }
</style>
