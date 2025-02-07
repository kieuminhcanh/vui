<template>
  <div
    v-bind="useVuiBind(props)"
    class="list"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps, ListItemProps } from '#vui/types'
import { useVuiComponentDefaults, useVuiBind } from '#vui/composables'

export interface ListProps extends BaseProps {
  itemProps?: ListItemProps
  divider?: BaseDivider
}

const props = withDefaults(defineProps<ListProps>(), useVuiComponentDefaults('List'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .list {
      @apply flex flex-col;
    }
  }
</style>
