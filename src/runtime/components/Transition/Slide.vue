<template>
  <Transition
    class="transition-all ease-linear"
    :style="transitionDuration"
    :enter-from-class="activeClass"
    :enter-to-class="inActiveClass"
    :leave-from-class="inActiveClass"
    :leave-to-class="activeClass"
    :data-location="location"
  >
    <slot />
  </Transition>
</template>

<script lang="ts" setup>
const { location = 'left', duration } = defineProps<{
  location: 'left' | 'right'
  duration?: number | string
}>()

const transitionDuration = computed(() => ({
  '--tw-duration': duration ? `${duration}ms` : undefined,
}))

const activeClass = computed(() => location === 'left' ? '-translate-x-full' : 'translate-x-full')

const inActiveClass = computed(() => location === 'left' ? 'translate-x-0' : '-translate-x-0')
</script>

<style lang="scss">

</style>
