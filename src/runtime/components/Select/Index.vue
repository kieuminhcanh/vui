<template>
  <VBaseInput
    :clearable="clearable && !isEmpty"
    v-bind="{ variant, color, size, rounded, loading }"
  >
    <VButton
      :id="id"
      :size="size"
      variant="none"
      color="none"
      @click.stop="onClick"
      @keydown.up="onSelectIndex(false)"
      @keydown.down="onSelectIndex(true)"
      @keydown.esc="onBlur"
    >
      <template #end>
        <VBaseInputEvent
          v-bind="{ loading, clearable: isClearable }"
          @clear="onClear"
        >
          <VButton
            :icon="!state.opened ? '$expand' : '$collapse'"
            color="none"
            variant="text"
            padless
            aspect="square"
            @click.stop="onClick"
          />
        </VBaseInputEvent>
      </template>
      <div
        class="grow text-start space-x-1"
        :class="{ placeholder: placeholder && isEmpty }"
      >
        <template v-if="isEmpty">
          {{ placeholder }}
        </template>
        <template v-else-if="!Array.isArray(selected)">
          {{ selectedItems }}
        </template>
        <template v-else-if="!chip">
          {{ selectedItems.join(', ') }}
        </template>
        <template v-else>
          <template
            v-for="item in selected"
            :key="item"
          >
            <VChip
              :text="items[item].text || items[item]"
              closable
              size="xs"
              @close.stop="onSelect(item)"
            />
          </template>
        </template>
      </div>
    </VButton>
    <input
      v-model="selected"
      hidden
      type="text"
      class="hidden"
    >
    <VList
      v-if="state.opened"
      v-on-click-outside="[() => onBlur(), { ignore: [`#${id}`] }]"
      padless
      variant="solid"
      color="white"
      rounded="md"
      class="v-input-items"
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
  chip?: boolean
  itemValue?: string
  itemText?: string
  returnObject?: boolean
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

const modelValue = defineModel<string | number | object | Array<string | number | object>>()

const selected = computed({
  get: () => {
    if (!modelValue.value) {
      return props.multiple ? [] : undefined
    }

    const findIndex = (item: any) => {
      if (isObjectItems.value) {
        return props.items.findIndex(i => i[props.itemValue!] === (props.returnObject ? item[props.itemValue!] : item))
      }
      return props.items.findIndex(i => i === item)
    }

    if (Array.isArray(modelValue.value)) {
      return modelValue.value.map(findIndex)
    }
    return findIndex(modelValue.value)
  },
  set: (value) => {
    const mapValue = (v?: number) => {
      if (v === undefined) {
        return undefined
      }
      const item = props.items[v]
      if (isObjectItems.value) {
        return props.returnObject ? item : item[props.itemText!]
      }
      return item
    }

    if (Array.isArray(value)) {
      modelValue.value = value.map(mapValue)
    }
    else {
      modelValue.value = mapValue(value)
    }
  },
})

const isEmpty = computed(() => selected.value === undefined || (Array.isArray(selected.value) && selected.value.length === 0))
const isClearable = computed(() => props.clearable && !isEmpty.value)
const isObjectItems = computed(() => props.items.every(item => typeof item === 'object'))

const selectedItems = computed(() => {
  if (selected.value === undefined) {
    return undefined
  }

  const getItem = (index: number) => props.items[index]
  const getText = (item: any) => isObjectItems.value ? item[props.itemText!] : item

  if (Array.isArray(selected.value)) {
    return selected.value.map(getItem).map(getText)
  }

  return getText(getItem(selected.value))
})

function onBlur() {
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
  if (next) {
    state.index = Math.min(state.index + 1, props.items.length - 1)
  }
  else {
    state.index = Math.max(state.index - 1, 0)
  }
}

function onClear() {
  if (Array.isArray(selected.value)) {
    selected.value = []
  }
  else {
    selected.value = undefined
  }
}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-input-items {
      @apply absolute -bottom-0 left-0 right-0 translate-y-full max-h-80 z-10 overflow-y-auto overflow-x-hidden drop-shadow-xl;
    }
  }
</style>
