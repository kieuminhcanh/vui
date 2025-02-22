<template>
  <div
    class="v-sheet"
    v-bind="useVuiBind(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps } from '#vui/types'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface SheetProps extends BaseProps {
  divider?: BaseDivider
}

const props = withDefaults(defineProps<SheetProps>(), useVuiDefaults('Sheet'))
</script>

<style lang="scss"></style>
