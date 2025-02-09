<template>
  <VLink
    v-bind="useVuiBindObject(props)"
  />
</template>

<script lang="ts" setup>
import type { ButtonProps } from '#vui/types'
import { useVuiBindObject, useVuiComponentDefaults } from '#vui/composables'

export interface BreadcrumbsItemProps extends ButtonProps {}

const props = withDefaults(defineProps<BreadcrumbsItemProps>(), useVuiComponentDefaults('BreadcrumbsItem'))
// console.log('BreadcrumbsItem', props)
</script>

<style lang="scss"></style>
