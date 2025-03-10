<template>
  <div
    class="v-content"
    :style="{ textAlign }"
  >
    <slot
      v-if="title"
      name="title"
    >
      <p class="v-title">
        {{ title }}
      </p>
    </slot>

    <slot
      v-if="subtitle"
      name="subtitle"
    >
      <p class="v-subtitle">
        {{ subtitle }}
      </p>
    </slot>

    <slot>{{ text }}</slot>
  </div>
</template>

<script lang="ts" setup>
import type { CSSProperties } from 'vue'

export interface BaseContentProps {
  title?: string
  subtitle?: string
  text?: string
  textAlign?: CSSProperties['textAlign']
}

defineProps<BaseContentProps>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-content {
      @apply text-inherit text-start overflow-hidden select-text;

      .v-title {
        @apply font-semibold;
      }

      .v-subtitle {
        @apply opacity-70;
        font-size: calc(var(--text-base) * 0.9);
      }
    }

  }
</style>
