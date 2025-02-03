<template>
  <router-link
    :to
    v-bind="useVuiDataFilter(props)"
  >
    <slot />
  </router-link>
  <!-- <component
    :is="href ? 'a' : 'router-link'"
    v-bind="useVuiDataFilter(props)"
  >
    <slot />
  </component> -->
</template>

<script lang="ts" setup>
import type { LinkProps } from '#vui/types'
import { useVuiDataFilter } from '#vui/composables'

const { to = '', ...props } = defineProps<LinkProps>()
console.log('Link', to)
</script>

<style lang="scss">

</style>
