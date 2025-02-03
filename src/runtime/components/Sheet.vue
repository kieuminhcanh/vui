<template>
  <div
    :data-ui="useVuiData(props, { divider, variant })"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface SheetProps extends BaseProps {
  divider?: BaseDivider
}

const { variant = 'solid', ...props } = defineProps<SheetProps>()
</script>

<style lang="scss"></style>
