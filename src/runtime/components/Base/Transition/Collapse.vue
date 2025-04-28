<template>
  <Transition
    :style="{
      '--tw-duration': `${duration}ms`,
    }"
    enter-active-class="overflow-hidden transition-all ease-linear"
    leave-active-class="overflow-hidden transition-all ease-linear"
    mode="out-in"
    @before-enter="onBeforeEnter"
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
  direction?: 'vertical' | 'horizontal'
}

const { duration = 150, direction = 'vertical' } = defineProps<TransitionCollapseProps>()

function onBeforeEnter(element: any) {
  if (direction === 'vertical') {
    element.style.height = 0
    element.style.width = '100%'
  }
  else {
    element.style.width = 0
    element.style.height = '100%'
  }
}

function onEnter(element: any) {
  if (direction === 'vertical') {
    element.style.height = `${element.scrollHeight}px`
  }
  else {
    element.style.width = `${element.scrollWidth}px`
  }
}

function onAfterEnter(element: any) {
  element.style.removeProperty('height')
  element.style.removeProperty('width')
}

function onBeforeLeave(element: any) {
  if (direction === 'vertical') {
    element.style.height = `${element.scrollHeight}px`
  }
  else {
    element.style.width = `${element.scrollWidth}px`
    console.log(`${element.scrollWidth}px`)
  }
}

function onLeave(element: any) {
  if (direction === 'vertical') {
    element.style.height = 0
    element.style.paddingTop = 0
    element.style.paddingBottom = 0
  }
  else {
    element.style.width = '0px'
    element.style.paddingLeft = 0
    element.style.paddingRight = 0
  }
}
</script>

<style></style>
