<template>
  <div
    class="accordion"
    :data-ui="useVuiData(props, { rounded, shadow })"
    data-divider="y"
    :style="{
      '--accordion-item-rounded': `var(--radius-${rounded})`,
    }"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { provide, ref } from 'vue'
import type { BaseProps } from '#vui/types'
import { useVuiData } from '#vui/composables'

export interface AccordionListProps extends BaseProps {
  multiple?: boolean
  activeColor?: string
}

const { rounded = 'sm', shadow = 'lg', ...props } = defineProps<AccordionListProps>()

const modelValue = defineModel({ default: [], type: Array<boolean> })

// const emit = defineEmits<{
//   'update:modelValue': [value: boolean[]]
// }>()

const items = ref<boolean[]>([])

function add(value: boolean) {
  const index = items.value.push(value) - 1
  if (!value) {
    items.value[index] = Boolean(modelValue[index])
  }
  // emit('update:modelValue', items.value)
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
  // emit('update:modelValue', items.value)
}

provide('items', items)
provide('add', add)
provide('toggle', toogle)
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .accordion {

      [data-rounded='lg'] {
        &:first-child {
          &:first-child{
            @apply rounded-t-lg;
          }
        }
      }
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
