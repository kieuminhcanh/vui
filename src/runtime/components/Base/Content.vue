<template>
  <div
    v-if="title || subtitle || text"
    class="content"
  >
    <slot v-if="title" name="title">
      <p class="title">
        {{ title }}
      </p>
    </slot>

    <slot v-if="subtitle" name="subtitle">
      <p class="subtitle">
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
  @reference '../../styles/index.css';

  @layer base {
    .title {
      @apply text-inherit font-semibold;
    }

    .subtitle {
      @apply text-inherit opacity-70;
    }
  }
</style>
