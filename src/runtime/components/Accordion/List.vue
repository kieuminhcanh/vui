<template>
  <div
    class="accordion"
    :data-rounded="rounded"
    :data-shadow="shadow"
    data-divider="y"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { provide, ref } from 'vue'

const { multiple = false, modelValue = [], rounded = 'sm', shadow = 'lg' } = defineProps<{
  multiple?: boolean
  modelValue?: boolean[]
  color?: string
  activeColor?: string
  rounded?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  variant?: string
  shadow?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean[]]
}>()

const items = ref<boolean[]>([])

function add(value: boolean) {
  const index = items.value.push(value) - 1
  if (!value) {
    items.value[index] = Boolean(modelValue[index])
  }
  emit('update:modelValue', items.value)
  return index
}

function toogle(index: number) {
  if (!multiple) {
    items.value.forEach((_, i) => {
      if (i === index) return
      items.value[i] = false
    })
  }
  items.value[index] = !items.value[index]
  emit('update:modelValue', items.value)
}

provide('items', items)
provide('add', add)
provide('toggle', toogle)
</script>

<style>
  @import '../../styles/main.css' reference;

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
