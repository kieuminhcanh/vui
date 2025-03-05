<template>
  <VBaseInput
    :clearable="clearable && !!selectedItems"
    v-bind="{ variant, color, size, rounded, loading }"
    @clear="onClear"
  >
    <VButton

      class="v-input relative"
      :text="Array.isArray(selectedItems) && selectedItems.length > 0 ? selectedItems.join(', ') : selectedItems?.toString() || placeholder"
      :class="{ placeholder: placeholder && !selectedItems }"
      :size="size"
      variant="none"
      color="none"
      @click.stop="onClick"
      @keydown.up="onSelectIndex(false)"
      @keydown.down="onSelectIndex(true)"
      @keydown.esc="onBlur"
    />
    <input
      v-model="selected"
      hidden
      type="text"
      class="hidden"
    >
    <VList
      v-if="state.opened"
      v-on-click-outside="[() => onBlur(), { capture: false }]"
      padless
      variant="solid"
      color="white"
      rounded="md"
      class="v-input-items absolute -bottom-0 left-0 right-0 translate-y-full max-h-80 z-10  overflow-y-auto overflow-x-hidden drop-shadow-xl"
    >
      <template
        v-for="(item, index) in items"
        :key="`${id}-${index}`"
      >
        <VListItem
          :avatar="item.avatar"
          :size="size"
          :icon="item.icon"
          :title="item.name"
          color="default"
          :active="index === state.index || (Array.isArray(selected) ? selected.includes(index) : selected === index)"
          :subtitle="item.email"
          :text="item.text || item"
          @click.stop="onSelect(index)"
        />
      </template>
    </VList>
  </VBaseInput>
</template>

<script setup lang="ts">
import { reactive, useId, computed } from 'vue'
import { vOnClickOutside } from '@vueuse/components'

import type { BaseInputProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface SelectItem {
  value: string | number
  label: string
}

export interface SelectProps extends BaseInputProps {
  items?: Array<any>
  multiple?: boolean
}

const emit = defineEmits(['open', 'close'])

const props = withDefaults(defineProps<SelectProps>(), useVuiDefaults('Select'))

const id = useId()

const state = reactive({
  opened: false,
  itemValue: '',
  index: -1,
  keep: false,
})

const selected = defineModel<number | number[]>()

const selectedItems = computed(() => {
  if (selected.value === undefined) {
    return undefined
  }
  if (Array.isArray(selected.value)) {
    return selected.value.map(v => props.items[v])
  }

  return props.items[selected.value]
})

function onBlur() {
  console.log('onBlur')
  onOpen(false)
}

function onClick() {
  if (state.index > -1) {
    return onSelect(props.items[state.index])
  }

  onOpen(!state.opened)
}

function onOpen(opened = true) {
  state.opened = opened
  if (opened) {
    emit('open')
  }
  else {
    emit('close')
  }
}

function onSelect(index: number) {
  console.log('onSelect', index)
  if (props.multiple) {
    if (Array.isArray(selected.value)) {
      if (selected.value.includes(index)) {
        selected.value = selected.value.filter(v => v !== index)
      }
      else {
        selected.value = [...selected.value, index]
      }
    }
    else {
      selected.value = [index]
    }
  }
  else {
    selected.value = index
  }
  state.index = -1
  if (!props.multiple) {
    onOpen(false)
  }
}

function onSelectIndex(next: boolean) {
  console.log('onSelectIndex', next)

  if (next) {
    state.index = Math.min(state.index + 1, props.items.length - 1)
  }
  else {
    state.index = Math.max(state.index - 1, 0)
  }
}

function onClear() {
  console.log('onClear')
  if (Array.isArray(selected.value)) {
    selected.value = []
  }
  else {
    selected.value = undefined
  }
}
</script>

<style></style>
