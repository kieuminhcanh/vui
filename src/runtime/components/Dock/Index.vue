<template>
  <Teleport defer to=".app">
    <VBaseWrap :when="drawer">
      <template #wrapper>
        <VTransitionFade
          enter-to-class="opacity-70"
          leave-from-class="opacity-70"
          @after-enter="showContent = true"
        >
          <VBackdrop v-if="modelValue" @click="modelValue = false">
            <VTransitionSlide
              appear
              class="dock-content"
              name="content"
            >
              <slot v-if="showContent && modelValue" />
            </VTransitionSlide>
          </VBackdrop>
        </VTransitionFade>
      </template>
      <div
        v-if="modelValue"
        v-bind="useVuiBind(props)"
        :id="`${position}-${id}`"
        :key="`${position}-${id}`"
        class="dock"
        :style="{ gridArea: `${position}-${id}` }"
      >
        <slot />
      </div>
    </VBaseWrap>
  </Teleport>
</template>

<script lang="ts" setup>
import { useId, watch, ref } from 'vue'
import { useVuiBind, useVuiDefaults, useAppLayout } from '#vui/composables'

export interface DockProps {
  position?: 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end'
  order?: number
  drawer?: boolean
}

const props = withDefaults(defineProps<DockProps>(), useVuiDefaults('Dock'))
const id = useId()
const modelValue = defineModel({ default: false, type: Boolean })

export interface Item {
  position: 'top' | 'bottom' | 'left' | 'right'
  order: number
  id: string
}
const { updateLayoutItem } = useAppLayout()
const showContent = ref(false)

watch(() => props.order, () => {
  updateLayoutItem()
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .dock {
      &[drawer="true"] {
        @apply fixed h-screen top-0 left-0 z-50;
      }

    }
  }

  .content-enter-active {
    animation: wait-and-slide-up 700ms;
  }

@keyframes wait-and-slide-up {
  0% {
    transform: translateY(100%);
  }

  50% {
    transform: translateY(100%);
  }

  100% {
    transform: translateY(0);
  }
}
</style>
