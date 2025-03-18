<template>
  <slot name="activator" v-bind="{ open: onOpen, close: onClose, toggle: onToggle }" />
  <Teleport :to="target" :disabled="!target">
    <div v-if="modelValue" v-on-click-outside="[onClose, { ignore: [target] }]" class="v-popover" :data-ui="useDataUi({ position })" :style="{ zIndex }">
      <slot />
    </div>
  </Teleport>
</template>

<script
  lang="ts"
  setup
>
import { useParentElement, useEventListener, type Fn } from '@vueuse/core'
import { onMounted } from 'vue'
import { vOnClickOutside } from '@vueuse/components'
import { useDataUi } from '#vui/composables'

export interface PopoverProps {
  activator?: string
  zIndex?: number
  position?: 'top' | 'bottom' | 'left' | 'right' | 'start' | 'end' | 'center'
}

const { activator, position = 'bottom', zIndex = 50 } = defineProps<PopoverProps>()

const modelValue = defineModel({ default: false, type: Boolean })
const parent = useParentElement()
let target: string | HTMLElement | null | undefined
let removeKeydownListener: Fn | undefined

function onOpen(e?: Event) {
  const element = e?.target as HTMLElement
  element.classList.add('relative')
  target = element
  modelValue.value = true
  removeKeydownListener = useEventListener(document, 'keydown', (e) => {
    if (e.key === 'Escape') {
      onClose()
    }
  })
}

function onClose() {
  modelValue.value = false
  removeKeydownListener?.()
}

function onToggle(e: Event) {
  if (modelValue.value) onClose()
  else onOpen(e)
}

onMounted(() => {
  const activatorElement = activator === 'parent' ? parent.value : document.querySelector(activator as string)
  useEventListener(activatorElement, 'click', (e) => {
    if (e.target === activatorElement) {
      onToggle(e)
    }
  })
  activatorElement?.classList.add('cursor-pointer', 'select-none!')
})
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-popover {
      @apply absolute bg-default rounded-lg w-full shadow-md opacity-100!;

      &[data-ui~="position:top"] {
        @apply -top-1 left-1/2 -translate-y-full -translate-x-1/2;
      }

      &[data-ui~="position:bottom"] {
        @apply -bottom-1 left-1/2 translate-y-full -translate-x-1/2;
      }

      &[data-ui~="position:left"] {
        @apply -left-1 -translate-x-full top-1/2 -translate-y-1/2;
      }

      &[data-ui~="position:right"] {
        @apply -right-1 translate-x-full top-1/2 -translate-y-1/2;
      }
    }
  }
</style>
