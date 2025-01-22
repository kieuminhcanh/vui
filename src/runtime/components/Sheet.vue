<template>
  <div
    class="sheet"
    :data-rounded="rounded"
    :data-shadow="shadow"
    :data-size="size"
    :data-color="color"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
const { rounded = 'sm', shadow = 'sm', size = 'sm' } = defineProps<{
  rounded?: string
  shadow?: string
  size?: string
  variant?: string
  color?: string
}>()
</script>

<style lang="scss"></style>
