<template>
  <li class="inline-flex items-center">
    <KButton
      size="none"
      v-bind="useVuiDataFilter(props)"
    />
  </li>
</template>

<script lang="ts" setup>
import { useVuiDataFilter } from '#vui/composables'
import type { ButtonProps } from '#vui/types'

export interface BreadcrumbsItemProps extends ButtonProps {}

const props = defineProps<BreadcrumbsItemProps>()
</script>

<style lang="scss"></style>
