<template>
  <span
    class="k-badge"
    :data-color="color"
    :data-rounded="rounded"
    :data-size="size"
    :data-variant="variant"
  >
    <slot>{{ text }}</slot>
  </span>
</template>

<script lang="ts" setup>
const { variant = 'outlined', color = 'default' } = defineProps<Partial<{
  text: string
  color: string
  rounded: string
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  variant: 'solid' | 'outlined' | 'ghost'
}>>()
</script>

<style>
  @import "../styles/main.css" reference;

  @layer base {
    .k-badge {
      @apply inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600;

      &[data-size='xs'] {
        @apply px-2 py-1 text-xs;
      }

      &[data-size='sm'] {
        @apply px-2 py-1 text-sm;
      }

      &[data-size='md'] {
        @apply px-2 py-1 text-base;
      }

      &[data-size='lg'] {
        @apply px-2 py-1 text-lg;
      }

      &[data-size='xl'] {
        @apply px-2 py-1 text-xl;
      }

      &[data-size='2xl'] {
        @apply px-2 py-1 text-2xl;
      }

      &[data-size='3xl'] {
        @apply px-2 py-1 text-3xl;
      }

    }
  }
</style>
