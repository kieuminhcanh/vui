<template>
  <img v-bind="useVuiBindObject(props)">
</template>

<script lang="ts" setup>
import { useVuiBindObject, useVuiDefaults } from '#vui/composables'

export interface CarouselItemProps {
  src?: string
  alt?: string
}

const props = withDefaults(defineProps<CarouselItemProps>(), useVuiDefaults('CarouselItem'))
</script>

<style lang="scss"></style>
