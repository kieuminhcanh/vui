<template>
  <ul
    :data-ui="useVuiData(props, { variant })"
    class="list"
  >
    <slot />
  </ul>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface GroupProps extends BaseProps { }

const { variant = 'text', ...props } = defineProps<GroupProps>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .list {
      @apply flex flex-col;
    }
  }
</style>
