<template>
  <VBaseWrap :when="leaveAbsolute">
    <template #wrapper>
      <div
        ref="el"
        class="transition-fade"
        v-bind="$attrs"
      />
    </template>
    <component
      v-bind="$attrs"
      :is="group ? TransitionGroup : Transition"
      :mode="mode"
      appear
      enter-from-class="opacity-0"
      :enter-to-class="enterToClass"
      enter-active-class="transition-all"
      :leave-from-class="leaveFromClass"
      leave-to-class="opacity-0"
      leave-active-class="transition-all"
      :style="{
        '--tw-duration': `${duration}ms`,
      }"
      @after-enter="$emit('afterEnter')"
      @before-leave="onBeforeLeave"
    >
      <slot />
    </component>
  </VBaseWrap>
</template>

<script lang="ts" setup>
import { Transition, TransitionGroup, useTemplateRef } from 'vue'

export interface TransitionFadeProps {
  duration?: number | string
  mode?: 'in-out' | 'out-in' | 'default'
  leaveAbsolute?: boolean
  group?: boolean
  tag?: string
  enterToClass?: string
  leaveFromClass?: string
}

const { duration = 150, mode = 'out-in', enterToClass = 'opacity-100', leaveFromClass = 'opacity-100' } = defineProps<TransitionFadeProps>()
const el = useTemplateRef('el')

defineEmits(['afterEnter'])

defineOptions({
  inheritAttrs: false,
})

function onBeforeLeave(element: any) {
  if (el.value) {
    el.value.style.minHeight = `${element.clientHeight}px`
  }
}
</script>

<style>
  @reference "../../../styles/index.css";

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
