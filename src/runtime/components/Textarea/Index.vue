<template>
  <VBaseInput v-bind="props" :clearable="clearable && !!modelValue" @clear="modelValue = undefined">
    <template #start-outer>
      <slot name="start-outer" />
    </template>
    <textarea @input="onInput" v-model="modelValue" :style="{ 
      maxHeight: maxHeight ? maxHeight + 'px' : undefined, 
      minHeight: minHeight ? minHeight + 'px' : undefined}">
      </textarea>
    <template #end-outer>
      <slot name="end-outer" />
    </template>
  </VBaseInput>
</template>

<script
  lang="ts"
  setup
>
import type { BaseInputProps } from '#vui/types'
import { useVuiDefaults, useVuiBind } from '#vui/composables'

export interface TextareaProps extends BaseInputProps {
  autoGrow?: boolean
  rows?: number
  maxHeight?: number
  minHeight?: number
}

const props = withDefaults(defineProps<TextareaProps>(), useVuiDefaults('Textarea'))

const modelValue = defineModel<string>()

function onInput(event: Event) {
  const element = event.target as HTMLTextAreaElement
  if (props.autoGrow) {
    element.style.height = element.scrollHeight + 'px'
  }



}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-textarea {}
  }
</style>
