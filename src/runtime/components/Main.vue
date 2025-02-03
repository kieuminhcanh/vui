<template>
  <main
    class="main"
    :data-ui="useVuiData(props)"
  >
    <slot name="left-sidebar" />
    <slot />
    <slot name="right-sidebar" />
  </main>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface MainProps extends Partial<Pick<BaseProps, 'width' | 'height'>> {}

const props = defineProps<MainProps>()
</script>

<style>
  @reference "../styles/index.css";

  @layer base {
    main {}
  }
</style>
