<template>
  <Sheet
    v-bind="{ ...props, variant }"
    tag="ul"
    class="list"
  >
    <slot />
  </Sheet>
</template>

<script lang="ts" setup>
import Sheet, { type SheetProps } from '../Sheet.vue'

export interface GroupProps extends SheetProps { }

const { variant = 'text', ...props } = defineProps<GroupProps>()
</script>

<style>
  @reference "../../styles/main.css";

  @layer base {
    .list {
      @apply flex flex-col;
    }
  }
</style>
