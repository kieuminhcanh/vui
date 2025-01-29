<template>
  <img
    v-if="src"
    :data-rounded="rounded"
    :data-size="size"
    :src="src"
    :alt="alt"
    class="avatar"
  >
  <div
    v-else
    :class="`rounded-${rounded}`"
    class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden backdrop-brightness-95"
  >
    <Icon v-if="icon" :name="icon" class="size-8" />
    <span v-else class="font-medium">{{ initials }}</span>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const { rounded = 'full', size = 'sm', ...props } = defineProps<{
  src?: string
  icon?: string
  alt?: string
  rounded?: string
  size?: string
}>()

const initials = computed(() => props.alt?.split(' ').map(word => word.charAt(0)).join(''))
</script>

<style>
  @reference "../styles/main.css";

  .avatar {
    @apply p-0;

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
