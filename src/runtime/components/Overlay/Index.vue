<template>
  <Teleport :to="target">
    <Transition enter-active-class="animate-fade-in" leave-active-class="animate-fade-out">
      <div
        v-if="modelValue"
        class="v-overlay"
        :data-ui="useDataUi({ 'hide-backdrop': hideBackdrop })"
        v-bind="$attrs"
        @click.self="onClose"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
import type { RendererElement } from 'vue'
import { useDataUi } from '#vui/composables'

export type Animate = 'fade' | 'slide'

export interface OverlayProps {
  target?: string | RendererElement | null | undefined
  zIndex?: number
  duration?: number
  hideBackdrop?: boolean
  enterAnimate?: string
  leaveAnimate?: string
}

defineOptions({
  inheritAttrs: false,
})

withDefaults(defineProps<OverlayProps>(), {
  target: 'body',
  zIndex: 50,
  duration: 300,
  position: '',
  hideBackdrop: false,
  enterAnimate: 'animate-fade-in',
  leaveAnimate: 'animate-fade-out',
})

function onClose() {
  // if (!props.hideBackdrop) {
  modelValue.value = false
  // }
}

const modelValue = defineModel({ default: false, type: Boolean })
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
