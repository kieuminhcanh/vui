<template>
  <img v-bind="useVuiBindObject(props)">
</template>

<script lang="ts" setup>
import { useVuiBindObject } from '#vui/composables'

export interface CarouselItemProps {
  src?: string
  alt?: string
}

const props = defineProps<CarouselItemProps>()
</script>

<style lang="scss"></style>
