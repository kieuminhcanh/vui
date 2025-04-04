<template>
  <VBase class="grid">
    <template v-if="!$slots.default">
      <VRadio v-for="item in radioItems" :key="item.value" v-bind="useDataFilter(item)" v-model="modelValue" />
    </template>
    <template v-else>
      <template v-for="vnode in $slots.default()" :key="vnode.key">
        <component :is="vnode" v-model="modelValue" />
      </template>
    </template>
  </VBase>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { RadioItem } from '#vui/types'
import { useDataFilter, useDefaults } from '#vui/composables'

export interface RadioGroupProps {
  disabled?: boolean
  name?: string
  items?: RadioItem[] | string[]
}

const props = withDefaults(defineProps<RadioGroupProps>(), useDefaults('RadioGroup'))
const modelValue = defineModel<string | number>()

const radioItems = computed<RadioItem[]>(() => {
  if (Array.isArray(props.items)) {
    return props.items.map((item) => {
      if (typeof item === 'string') {
        return { text: item, value: item }
      }
      return item
    })
  }
  return []
})
</script>

<style lang="scss"></style>
