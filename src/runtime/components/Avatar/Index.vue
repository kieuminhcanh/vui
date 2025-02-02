<template>
  <KBaseElement
    v-if="props.src"
    tag="img"
    v-bind="{ ...props, size, rounded }"
    class="avatar"
  />
  <KBaseElement
    v-else
    tag="div"
    v-bind="{ ...props, size, rounded }"
    class="avatar"
  >
    <Icon
      v-if="props.icon"
      :name="props.icon"

      :style="{ fontSize: `calc(var(--text-${size}) * 1.5)` }"
    />
    <span
      v-else
      class="font-medium text-xs"
    >
      <slot>{{ props.text }}</slot>
    </span>
  </KBaseElement>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'

export interface AvatarProps extends BaseProps {
  src?: string
  icon?: string
  alt?: string
  text?: string
}

const { rounded = 'full', size = 'sm', ...props } = defineProps<AvatarProps>()
</script>

<style>
  @reference "../../styles/main.css";

  .avatar {
    @apply p-0 inline-flex bg-default-surface/5 overflow-hidden;

    &:has(span){
      @apply items-center justify-center;
    }
    /*
   * SIZE
   */
    &[data-size="xs"] {
      @apply w-6 h-6;
    }

    &[data-size="sm"] {
      @apply w-8 h-8;
    }

    &[data-size="md"] {
      @apply w-10 h-10;
    }

    &[data-size="lg"] {
      @apply w-12 h-12;
    }

    &[data-size="xl"] {
      @apply w-16 h-16;
    }

    &[data-size="2xl"] {
      @apply w-20 h-20;
    }

    &[data-size="3xl"] {
      @apply w-24 h-24;
    }
  }
</style>
