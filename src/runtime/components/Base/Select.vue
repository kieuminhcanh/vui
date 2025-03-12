<template>
  <VBaseInput v-bind="props">
    <VBase
      v-bind="{ variant, color, size }"
      :id="id"
      class="v-base-input cursor-pointer px-3"
      @click.stop="onClick"
      @keydown.up="onSelectIndex(false)"
      @keydown.down="onSelectIndex(true)"
      @keydown.esc="onBlur"
    >
      <slot name="start">
        <VBaseButton v-if="icon || avatar" v-bind="{ icon, avatar, ...startButton }" />
      </slot>
      <div class="v-input">
        <slot v-bind="{ opened: state.opened }" />
      </div>
      <slot name="end">
        <VBaseAvatar v-if="loading" loading />
        <VBaseButton v-if="clearable" icon="$delete" @click.stop="$emit('clear')" />
        <VBaseButton v-if="endIcon || endAvatar" v-bind="{ icon: endIcon, avatar: endAvatar, ...endButton }" />
      </slot>
    </VBase>
  </VBaseInput>
</template>

<script
  setup
  lang="ts"
>
import { reactive, useId } from 'vue'
// import { vOnClickOutside } from '@vueuse/components'

import type { BaseInputProps } from '#vui/types'
// import { useVuiDefaults } from '#vui/composables'

export interface SelectItem {
  value: string | number
  label: string
}

export interface BaseSelectProps extends BaseInputProps {
  items?: Array<any>
  multiple?: boolean
  chip?: boolean
  itemValue?: string
  itemText?: string
  returnObject?: boolean
}

const emit = defineEmits(['open', 'close', 'clear'])

const props = withDefaults(defineProps<BaseSelectProps>(), {
  items: () => [],
})

const id = useId()

const state = reactive({
  opened: false,
})

function onBlur() {
  onOpen(false)
}

function onClick() {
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
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-base-input-items {
      @apply absolute -bottom-0 left-0 right-0 translate-y-full max-h-80 z-10 overflow-y-auto overflow-x-hidden drop-shadow-xl;
    }
  }
</style>
