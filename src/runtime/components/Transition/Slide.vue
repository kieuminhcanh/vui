<template>
  <Transition
    :style="transitionDuration"
    :enter-from-class="activeClass"
    :enter-to-class="inActiveClass"
    enter-active-class="transition-all ease-linear"
    :leave-from-class="inActiveClass"
    :leave-to-class="activeClass"
    leave-active-class="transition-all ease-linear"
  >
    <slot />
  </Transition>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

export interface TransitionSlideProps {
  location?: 'left' | 'right'
  duration?: number | string
}

const { location = 'left', duration } = defineProps<TransitionSlideProps>()

const transitionDuration = computed(() => ({
  '--tw-duration': duration ? `${duration}ms` : undefined,
}))

const activeClass = computed(() => location === 'left' ? '-translate-x-full' : 'translate-x-full')

const inActiveClass = computed(() => location === 'left' ? 'translate-x-0' : '-translate-x-0')
</script>

<style lang="scss">

</style>
