<template>
  <slot v-bind="{ id }" name="activator" />
  <Teleport :to="target" :disabled="!target">
    <div
      v-if="modelValue"
      v-on-click-outside="[onClose, { ignore: [target] }]"
      class="v-popover"
      :data-ui="useDataUi({ position })"
      :style="{ zIndex }"
      v-bind="$attrs"
    >
      <slot />
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { useParentElement, useEventListener, type Fn } from '@vueuse/core'
import { onMounted, watch, useId, useSlots } from 'vue'
import { vOnClickOutside } from '@vueuse/components'
import { useElementHover } from '@vueuse/core'
import { useDataUi } from '#vui/composables'

export interface PopoverProps {
  activator?: string
  zIndex?: number
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom'
  openOnHover?: boolean
  delayOpen?: number
  delayClose?: number
}

const { activator, openOnHover, position = 'bottom', delayOpen = 150, delayClose = 150, zIndex = 50 } = defineProps<PopoverProps>()

const modelValue = defineModel({ default: false, type: Boolean })
const id = useId()
const slots = useSlots()

const parent = useParentElement()
let target: string | HTMLElement | null | undefined
let removeKeydownListener: Fn | undefined
defineOptions({ inheritAttrs: false })

function onOpen() {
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

function setOpen(status: boolean) {
  if (status) onOpen()
  else onClose()
}

onMounted(() => {
  const activatorElement = activator === 'parent' ? parent.value : document.querySelector(slots.activator ? `#${id}` : activator as string)
  if (!activatorElement) {
    console.error('No activator element found')
    return
  }

  if (openOnHover) {
    const isHovering = useElementHover(activatorElement, { delayEnter: delayOpen, delayLeave: delayClose })
    watch(isHovering, setOpen)
  }

  useEventListener(activatorElement, 'click', (e) => {
    console.log('click')

    if (e.target === activatorElement) {
      setOpen(!modelValue.value)
    }
  })

  target = activatorElement as HTMLElement
  activatorElement.classList.add('cursor-pointer', 'select-none!', 'relative')
})
</script>

<style>
  @reference "../../../styles/index.css";

  @layer base {
    .v-popover {
      @apply absolute bg-default rounded-lg w-full shadow-md opacity-100!;

      &[data-ui~="fixed:true"] {
        @apply fixed;
      }

      &[data-ui~="position:top"] {
        @apply -top-1 left-1/2 -translate-y-full -translate-x-1/2;
      }

      &[data-ui~="position:top-left"] {
        @apply -top-1 left-0 -translate-y-full;
      }

      &[data-ui~="position:top-right"] {
        @apply -top-1 right-0 -translate-y-full ;
      }

      &[data-ui~="position:bottom"] {
        @apply -bottom-1 left-1/2 translate-y-full -translate-x-1/2;
      }

      &[data-ui~="position:bottom-left"] {
        @apply -bottom-1 left-0 translate-y-full;
      }

      &[data-ui~="position:bottom-right"] {
        @apply -bottom-1 right-0 translate-y-full;
      }

      &[data-ui~="position:left"] {
        @apply -left-1 -translate-x-full top-1/2 -translate-y-1/2;
      }

      &[data-ui~="position:left-top"] {
        @apply -left-1 top-0 -translate-x-full;
      }

      &[data-ui~="position:left-bottom"] {
        @apply -left-1 bottom-0 -translate-x-full;
      }

      &[data-ui~="position:right"] {
        @apply -right-1 translate-x-full top-1/2 -translate-y-1/2;
      }

      &[data-ui~="position:right-top"] {
        @apply -right-1 top-0 translate-x-full;
      }

      &[data-ui~="position:right-bottom"] {
        @apply -right-1 bottom-0 translate-x-full;
      }
    }
  }
</style>
