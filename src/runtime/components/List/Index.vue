<template>
  <KBaseElement
    v-bind="{ ...props, variant }"
    tag="ul"
    class="list"
  >
    <slot />
  </KBaseElement>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'

export interface GroupProps extends BaseProps { }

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
