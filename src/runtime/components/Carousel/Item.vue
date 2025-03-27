<template>
  <img v-bind="useVuiBindObject(props)">
</template>

<script lang="ts" setup>
import { useVuiBindObject, useDefaults } from '#vui/composables'

export interface CarouselItemProps {
  src?: string
  alt?: string
}

const props = withDefaults(defineProps<CarouselItemProps>(), useDefaults('CarouselItem'))
</script>

<style lang="scss"></style>
