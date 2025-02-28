<template>
  <div
    v-bind="useVuiBind(props)"
    class="v-list"
  >
    <slot name="header" />
    <slot />
    <slot name="footers" />
  </div>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps, ListItemProps } from '#vui/types'
import { useVuiDefaults, useVuiBind } from '#vui/composables'

export interface ListProps extends BaseProps {
  itemProps?: ListItemProps
  divider?: BaseDivider
}

const props = withDefaults(defineProps<ListProps>(), useVuiDefaults('List'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-list {
      @apply flex flex-col;
    }
  }
</style>
