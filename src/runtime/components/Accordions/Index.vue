<template>
  <div
    class="accordion"
    v-bind="useVuiBind(props)"
    :style="{
      '--accordion-rounded': `var(--radius-${rounded})`,
    }"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { provide, ref } from 'vue'
import { useVuiBind, useVuiComponentDefaults } from '#vui/composables'
import type { AccordionsItemProps, BaseDivider, BaseProps } from '#vui/types'

export interface AccordionsProps extends BaseProps {
  multiple?: boolean
  activeColor?: string
  divider?: BaseDivider
  itemProps?: AccordionsItemProps
}

const props = withDefaults(defineProps<AccordionsProps>(), useVuiComponentDefaults('Accordions'))
const modelValue = defineModel({ default: [], type: Array<boolean> })

const items = ref<boolean[]>([])

function add(value: boolean) {
  const index = items.value.push(value) - 1
  if (!value) {
    items.value[index] = Boolean(modelValue[index])
  }
  return index
}

function toogle(index: number) {
  if (!props.multiple) {
    items.value.forEach((_, i) => {
      if (i === index) return
      items.value[i] = false
    })
  }
  items.value[index] = !items.value[index]
}

provide('items', items)
provide('add', add)
provide('toggle', toogle)
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {

    .accordion {
      @apply flex flex-col;
    }

    [data-shadow='none'] {
      @apply shadow-none;
    }

    [data-shadow='xs'] {
      @apply shadow-xs;
    }

    [data-shadow='sm'] {
      @apply shadow-sm;
    }

    [data-shadow='md'] {
      @apply shadow-md;
    }

    [data-shadow='lg'] {
      @apply shadow-lg;
    }

    [data-shadow='xl'] {
      @apply shadow-xl;
    }

    [data-shadow='2xl'] {
      @apply shadow-2xl;
    }
  }
</style>
