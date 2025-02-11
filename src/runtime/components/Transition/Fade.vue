<template>
  <VBaseWrap :is="leaveAbsolute">
    <template #wrapper>
      <div ref="el" class="transition-fade" />
    </template>
    <Transition
      :mode="mode"
      appear
      enter-from-class="enter-from opacity-0"
      enter-to-class="enter-to opacity-100"
      enter-active-class="transition-all"
      leave-from-class="leave-from opacity-100"
      leave-to-class="opacity-0"
      leave-active-class="transition-all"

      :style="{
        '--tw-duration': `${duration}ms`,
      }"
      @before-leave="onBeforeLeave"
    >
      <slot />
    </Transition>
  </VBaseWrap>
</template>

<script lang="ts" setup>
import { useTemplateRef } from 'vue'

export interface TransitionFadeProps {
  duration?: number | string
  mode?: 'in-out' | 'out-in' | 'default'
  leaveAbsolute?: boolean
}

const { duration = 150, mode = 'out-in' } = defineProps<TransitionFadeProps>()
const el = useTemplateRef('el')

function onBeforeLeave(element: any) {
  if (el.value) {
    el.value.style.minHeight = `${element.clientHeight}px`
  }
}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .transition-fade {
      @apply grid transition-all;

      >:first {
        display: flex;
        flex-direction: column;
        justify-content: start;
        color: white;
      }

      >* {
        grid-area: 1/-1;
      }

    }
  }
</style>
