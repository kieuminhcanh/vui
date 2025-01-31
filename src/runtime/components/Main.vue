<template>
  <Sheet
    tag="main"
    class="main"
    v-bind="getBindData(props)"
  >
    <slot name="left-sidebar" />
    <slot />
    <slot name="right-sidebar" />
  </Sheet>
</template>

<script lang="ts" setup>
import Sheet, { type SheetProps } from './Sheet.vue'
import { getBindData } from '#imports'

export interface MainProps extends Partial<Pick<SheetProps, 'width' | 'height'>> {}

const props = defineProps<MainProps>()
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    main {}
  }
</style>
