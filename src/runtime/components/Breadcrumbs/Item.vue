<template>
  <VLink v-bind="props" />
</template>

<script lang="ts" setup>
import type { LinkProps } from '#vui/types'
import { useDefaults } from '#vui/composables'

export interface BreadcrumbsItemProps extends LinkProps {}

const props = withDefaults(defineProps<BreadcrumbsItemProps>(), useDefaults('BreadcrumbsItem'))
</script>

<style lang="scss"></style>
