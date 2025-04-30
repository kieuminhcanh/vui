<template>
  <VBaseLink v-bind="props" />
</template>

<script lang="ts" setup>
import type { LinkProps } from '#vui/types'

export interface BreadcrumbsItemProps extends LinkProps {}

const props = defineProps<BreadcrumbsItemProps>()
</script>

<style lang="scss"></style>
