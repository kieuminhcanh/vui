<template>
  <div
    v-if="title || subtitle || text"
    class="v-content"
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
export interface BaseContentProps {
  title?: string
  subtitle?: string
  text?: string
}

defineProps<BaseContentProps>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-content {
      @apply grow text-inherit text-start;

      .v-title {
        @apply font-semibold;
      }

      .v-subtitle {
        @apply opacity-70;
      }
    }

  }
</style>
