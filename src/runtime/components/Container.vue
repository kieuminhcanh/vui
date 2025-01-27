<template>
  <div :class="!full ? 'container' : 'w-full' " :data-size="size">
    <slot />
  </div>
</template>

<script lang="ts" setup>
const { size = 'md', full } = defineProps<{
  size?: string
  full?: boolean
}>()
</script>

<style></style>
