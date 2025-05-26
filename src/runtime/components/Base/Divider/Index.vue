<template>
  <div
    class="divider"
    :class="{
      'divider-horizontal': !vertical,
      'divider-vertical': vertical,
    }"
  />
</template>

<script lang="ts" setup>
export interface DividerProps {
  vertical?: boolean
}

const { vertical } = defineProps<DividerProps>()
</script>

<style>
  @reference "../../../styles/theme.css";

  @layer base {
    .divider {
      @apply bg-gray-100 w-full self-stretch items-center flex;

      &.divider-horizontal {
        @apply h-[1px] w-auto;
      }

      &.divider-vertical {
        @apply h-auto w-[1px] flex-col self-stretch;
      }
    }
  }
</style>
