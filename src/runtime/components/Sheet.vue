<template>
  <div
    class="sheet"
    v-bind="useVuiBind(props)"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps } from '#vui/types'
import { useVuiComponentDefaults, useVuiBind } from '#vui/composables'

export interface SheetProps extends BaseProps {
  divider?: BaseDivider
}

const props = withDefaults(defineProps<SheetProps>(), useVuiComponentDefaults('Sheet'))
</script>

<style lang="scss"></style>
