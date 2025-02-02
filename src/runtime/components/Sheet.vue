<template>
  <KBaseElement
    :tag="tag"
    :variant="variant"
    v-bind="props"
  >
    <slot />
  </KBaseElement>
</template>

<script lang="ts" setup>
import type { BaseDivider, BaseProps } from '#vui/types'

export interface SheetProps extends BaseProps {
  divider?: BaseDivider
}

const { tag = 'div', variant = 'solid', ...props } = defineProps<SheetProps>()
</script>

<style lang="scss"></style>
