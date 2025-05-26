<template>
  <VLayout class="v-app" v-bind="props">
    <slot />
  </VLayout>
</template>

<script lang="ts" setup>
import type { LayoutProps } from '#vui/types'

export interface AppProps extends LayoutProps {

}

const props = defineProps<AppProps>()
</script>

<style>
  @reference "../../styles/theme.css";

  @layer base {
    .v-app {
      @apply h-screen;
    }

  }
</style>
