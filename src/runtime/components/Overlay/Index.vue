<template>
  <Teleport to="body">
    <Transition
      :duration="duration"
      appear
      mode="out-in"
      :style="{
        'animation-duration': `${duration}ms`,
        'z-index': zIndex,
      }"
      class="animate-fade-in"
      leave-active-class="animate-fade-out"
      @enter="onEnter"
      @leave="onLeave"
    >
      <div
        v-if="modelValue"
        class="v-overlay"
        :data-ui="{ 'hide-backdrop': hideBackdrop }"
        @click="!hideBackdrop ? modelValue = false : undefined"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
export type Animate = 'fade' | 'slide'

export interface OverlayProps {
  zIndex?: number
  duration?: number
  hideBackdrop?: boolean
  position?: 'left' | 'right' | 'top' | 'bottom' | ''
  enterAnimate?: string
  leaveAnimate?: string
}

const props = withDefaults(defineProps<OverlayProps>(), {
  zIndex: 50,
  duration: 300,
  position: '',
  hideBackdrop: false,
  enterAnimate: 'animate-fade-in',
  leaveAnimate: 'animate-fade-out',
})

function onEnter(element: Element) {
  Array.from(element.children).forEach((child) => {
    child.classList.add(props.enterAnimate);
    (child as HTMLElement).style.animationDuration = `${props.duration}ms`
  })
}

function onLeave(element: Element) {
  element.children[0].classList.add(props.leaveAnimate)
}

const modelValue = defineModel<boolean>({ default: true, type: Boolean })
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-overlay {
      @apply fixed inset-0 bg-black/50 backdrop-blur-xs select-none;

      &[data-ui~="hide-backdrop:true"] {
        @apply bg-transparent backdrop-blur-none pointer-events-none;
      }
    }
  }
</style>
