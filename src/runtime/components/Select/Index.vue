<template>
  <VBaseInput
    :clearable="!!selected"
    v-bind="{ size }"
    @clear="selected = ''"
  >
    <VButton
      class="v-input ps-0"
      :text="selected || placeholder"
      color="none"
      :class="{ placeholder: placeholder && !selected }"
      v-bind="{ size }"
      @click="onClick"
      @focus="onFocus(true)"
      @blur="onFocus(false)"
    />
    <input
      v-model="selected"
      hidden
      type="text"
      class="hidden"
      v-bind="{ ...$attrs }"
    >
    <VList
      v-if="state.opened"
      padless
      variant="solid"
      color="white"
      rounded="md"
      class="v-input-items absolute -bottom-0 left-0 right-0 translate-y-full max-h-80 z-1  overflow-y-auto overflow-x-hidden drop-shadow-xl"
    >
      <template
        v-for="(item, index) in items"
        :key="`${id}-${index}`"
      >
        <VListItem
          :avatar="item.avatar"
          :icon="item.icon"
          :title="item.name"
          :subtitle="item.email"
          :text="item.text || item"
          class="px-3 py-1.5 hover:backdrop-brightness-95 cursor-pointer"
          @click="onSelect(item)"
        />
      </template>
    </VList>
  </VBaseInput>
</template>

<script setup lang="ts">
import { reactive, useId } from 'vue'
import type { BaseInputProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface SelectItem {
  value: string | number
  label: string
}

export interface SelectProps extends BaseInputProps {
  items: Array<any>
}

const emit = defineEmits(['open', 'close'])

const props = withDefaults(defineProps<SelectProps>(), useVuiDefaults('Select'))

const id = useId()

const state = reactive({
  focused: false,
  opened: false,
  itemValue: '',
})

const selected = defineModel({
  type: [String, Number, Object, Boolean],

  get(v) {
    return typeof v !== 'object' ? v : props.items.find(item => state.itemValue && item[state.itemValue] === v)
  },
  set(v) {
    return state.itemValue ? v[state.itemValue] : v
  },
})

function onFocus(status: boolean = true) {
  state.focused = status
  if (status) {
    emit('open')
    state.opened = status
  }
  else {
    emit('close')
    setTimeout(() => {
      state.opened = status
    }, 100)
  }
}

function onClick() {
  if (state.focused) {
    return state.focused = false
  }
  state.opened = !state.opened
}

function onSelect(item: any) {
  console.log('OnSelect', item)

  selected.value = item
  state.opened = false
  state.focused = false
}
</script>

<style></style>
