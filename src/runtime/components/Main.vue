<template>
  <KBaseElement
    tag="main"
    class="main"
    v-bind="props"
  >
    <slot name="left-sidebar" />
    <slot />
    <slot name="right-sidebar" />
  </KBaseElement>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'

export interface MainProps extends Partial<Pick<BaseProps, 'width' | 'height'>> {}

const props = defineProps<MainProps>()
</script>

<style>
  @reference "../styles/main.css";

  @layer base {
    main {}
  }
</style>
