<template>
  <img
    v-if="src"
    class="w-10 h-10"
    :class="`rounded-${rounded}`"
    :src="src"
    :alt="alt"
  >
  <div
    v-else
    :class="`rounded-${rounded}`"
    class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden backdrop-brightness-95"
  >
    <Icon v-if="icon" :name="icon" class="size-8" />
    <span v-else class="font-medium">{{ initials }}</span>
  </div>
</template>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  src?: string
  icon?: string
  alt?: string
  rounded?: string
}>(), {
  rounded: 'full',
})

const initials = computed(() => props.alt?.split(' ').map(word => word.charAt(0)).join(''))
</script>

<style lang="scss"></style>
