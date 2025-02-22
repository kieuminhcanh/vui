<template>
  <div class="v-app" v-bind="useVuiBind(props)">
    <template v-if="layout==='row'">
      <VAppHeader v-if="$slots.top || $slots.header">
        <slot name="top" />
        <slot name="header" />
      </VAppHeader>

      <VAppMain>
        <aside v-if="$slots.sidebar || $slots.start || $slots.left">
          <slot name="sidebar" />
          <slot name="start" />
          <slot name="left" />
        </aside>
        <VMain>
          <slot />
        </VMain>
        <aside v-if="$slots.end || $slots.right">
          <slot name="end" />
          <slot name="right" />
        </aside>
      </VAppMain>
      <VAppFooter v-if="$slots.bottom || $slots.footer">
        <slot name="bottom" />
        <slot name="footer" />
      </VAppFooter>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface AppUiClasses {
  app?: string
  header?: string
  main?: string
  footer?: string
}

export interface AppProps {
  layout?: 'row' | 'column' | 'custom'
}

const props = withDefaults(defineProps<AppProps>(), useVuiDefaults('App'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-app {
      @apply grid;

      &[data-ui~="layout:row"] {
        @apply grid-rows-1;
      }

      &[data-ui~="layout:column"] {
        @apply grid-cols-1;
      }

      &[data-ui~="layout:custom"] {}
    }

  }
</style>
