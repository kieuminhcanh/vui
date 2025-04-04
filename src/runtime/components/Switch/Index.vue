<template>
  <VBaseItem class="v-switch v-input-size" v-bind="useDataFilter(props)" @click="modelValue = !modelValue">
    <template #start>
      <input v-model="modelValue" type="checkbox">
      <div class="v-switch-status" />
    </template>
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter, useDefaults } from '#vui/composables'

export interface SwitchProps {
  name?: string
  disabled?: boolean
  text?: string
}

defineOptions({
  name: 'Radio',
})

const props = withDefaults(defineProps<SwitchProps>(), useDefaults('Switch'))
const modelValue = defineModel<boolean>()
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-switch {
      &>input{
        @apply hidden;
      }

      .v-switch-status {
        @apply relative w-11 h-6 p-0.5 bg-gray-200 rounded-full dark:bg-gray-700 transition-colors duration-300 ease-in-out;

        &::after {
          @apply content-[''] absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full  transition duration-300 ease-in-out;
        }
      }

      &:has(:checked) {
        .v-switch-status {
          @apply bg-blue-500;

          &::after {
            @apply translate-x-5;
          }

        }
      }
    }
  }
</style>
