<template>
  <Transition
    name="collapse"
    :style="{
      transitionDuration: `${duration}ms`,
    }"
    @before-enter="onBeforeEnter"
    @enter="onEnter"
    @before-leave="onBeforeLeave"
    @leave="onLeave"
  >
    <slot />
  </Transition>
</template>

<script lang="ts" setup>
const { duration = 300 } = defineProps<{
  name?: string
  duration?: number
}>()

function onBeforeEnter(element: any) {
  element.style.height = 0
}

function onEnter(element: any) {
  element.style.height = `${element.scrollHeight}px`
}

function onBeforeLeave(element: any) {
  element.style.height = `${element.scrollHeight}px`
}

function onLeave(element: any) {
  element.style.height = 0
  element.style.paddingTop = 0
  element.style.paddingBottom = 0
}
</script>

<style>
  @import '../../styles/main.css' reference;

  .collapse-enter-active,
  .collapse-leave-active {
    transition: all 0.3s ease-out;
    overflow: hidden;
  }
</style>
