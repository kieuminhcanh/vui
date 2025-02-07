<template>
  <Transition
    mode="out-in"
    enter-from-class="transform opacity-0"
    enter-to-class="opacity-100"
    enter-active-class="transition"

    leave-from-class="opacity-100"
    leave-to-class="transform opacity-0"
    leave-active-class="transition"
    :style="{
      '--tw-duration': duration ? `${duration}ms` : undefined,
    }"
  >
    <slot />
  </Transition>
</template>

<script lang="ts" setup>
export interface TransitionSlideProps {
  duration?: number | string
}

const { duration } = defineProps<TransitionSlideProps>()
</script>

<style lang="scss">

</style>
