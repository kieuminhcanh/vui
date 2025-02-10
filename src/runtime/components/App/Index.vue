<template>
  <div class="app" v-bind="useVuiBind(props)">
    <VAppMain>
      <slot />
    </VAppMain>
  </div>
</template>

<script lang="ts" setup>
import { useVuiBind, useVuiDefaults } from '#vui/composables'
import type { BaseHeight } from '#vui/types'

export interface AppProps {
  layout?: 'row' | 'column' | 'custom'
  height?: BaseHeight
}

const props = withDefaults(defineProps<AppProps>(), useVuiDefaults('App'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .app, .app-main {
      @apply flex flex-row flex-wrap;
    }

    .app-main{
      @apply grow;
    }

  }
</style>
