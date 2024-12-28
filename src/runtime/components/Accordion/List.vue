<template>
  <div class="k-accordion">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { provide, ref } from 'vue'

const { multiple = false, modelValue = [] } = defineProps<{
  multiple?: boolean
  modelValue?: boolean[]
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
    items.value.fill(false)
  }
  items.value[index] = !items.value[index]
  console.log('onToggle at List')

  emit('update:modelValue', items.value)
}

provide('items', items)
provide('add', add)
provide('toggle', toogle)
</script>

<style lang="scss"></style>
