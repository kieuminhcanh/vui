<template>
  <Teleport to="body">
    <Transition
      :duration="duration"
      appear
      :class="`animate-fade-in`"
      :leave-active-class="`animate-fade-out`"
      mode="out-in"
      :style="{
        '--tw-duration': `${duration}ms`,
        'animation-duration': `${duration}ms`,
        'z-index': zIndex,
      }"
    >
      <div
        v-if="modelValue"
        class="overlay"
        @click="modelValue = false"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
import { useCssVar } from '@vueuse/core'

export type Animate = 'fade' | 'slide'

export interface OverlayProps {
  zIndex?: number
  duration?: number
  position?: 'left' | 'right' | 'top' | 'bottom' | ''
  enterAnimate?: string
  leaveAnimate?: string
}

const props = withDefaults(defineProps<OverlayProps>(), {
  zIndex: 50,
  duration: 300,
  position: '',
  enterAnimate: 'animate-fade-in',
  leaveAnimate: 'animate-fade-out',
})

const modelValue = defineModel<boolean>({ default: true, type: Boolean })

const enterAnimate = useCssVar(`--${props.enterAnimate}`)
const leaveAnimate = useCssVar(`--${props.leaveAnimate}`)
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .overlay {
      @apply fixed inset-0 bg-black/50 backdrop-blur-xs;

      &.v-enter-to, & {
        >*{
          animation: v-bind(enterAnimate)
        }
      }

      &.v-leave-to {
        >* {
          animation: v-bind(leaveAnimate)
        }
      }
    }
  }
</style>
