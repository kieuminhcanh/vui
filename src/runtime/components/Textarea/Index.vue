<template>
  <div class="max-w-sm">
    <label
      for="hs-autoheight-textarea"
      class="block text-sm font-medium mb-2 dark:text-white"
    >Contact us</label>
    <textarea
      id="hs-autoheight-textarea"
      class="py-2 px-3 sm:py-3 sm:px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
      rows="3"
      placeholder="Say hi..."
      data-hs-textarea-auto-height=""
    />
  </div>
</template>

<script lang="ts" setup>
import type { BaseInputProps } from '#vui/types'
import { useVuiDefaults, useVuiBind } from '#vui/composables'

export interface TextareaProps extends BaseInputProps {
}

const props = withDefaults(defineProps<TextareaProps>(), useVuiDefaults('Textarea'))

const modelValue = defineModel<string>()
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-textarea {

    }
  }
</style>
