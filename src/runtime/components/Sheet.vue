<template>
  <component
    :is="tag"
    v-bind="getBindData(props, { variant })"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { BaseProps } from '#vui/types'
import { getBindData } from '#imports'

export interface SheetProps extends BaseProps {
  tag?: string
}

const { tag = 'div', variant = 'solid', ...props } = defineProps<SheetProps>()
</script>

<style lang="scss"></style>
