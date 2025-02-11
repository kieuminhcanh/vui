<template>
  <Transition
    class="overflow-hidden transition-all"
    :style="{
      '--tw-duration': duration ? `${duration}ms` : undefined,
    }"
    enter-from-class="h-0"
    @enter="onEnter"
    @before-leave="onBeforeLeave"
    @leave="onLeave"
    @after-enter="onAfterEnter"
  >
    <slot />
  </Transition>
</template>

<script lang="ts" setup>
export interface TransitionCollapseProps {
  duration?: number | string
}

defineProps<TransitionCollapseProps>()

function onEnter(element: any) {
  element.style.height = `${element.scrollHeight}px`
}

function onAfterEnter(element: any) {
  element.style.removeProperty('height')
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

<style></style>
