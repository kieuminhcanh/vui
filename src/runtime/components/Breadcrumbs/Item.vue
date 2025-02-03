<template>
  <li class="inline-flex items-center">
    <KButton v-bind="props" />
  </li>
</template>

<script lang="ts" setup>
import type { ButtonProps } from '#vui/types'

export interface BreadcrumbsItemProps extends ButtonProps {}

const props = defineProps<BreadcrumbsItemProps>()
</script>

<style lang="scss"></style>
