<template>
  <VBaseItem class="v-switch v-input-size" v-bind="useDataFilter(props)" :disabled="loading" @click="modelValue = !modelValue">
    <template #start>
      <input v-model="modelValue" type="checkbox">
      <div class="v-switch-status">
        <VIcon class="v-switch-num" :loading />
      </div>
    </template>
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter, useDefaults } from '#vui/composables'

export interface SwitchProps {
  name?: string
  disabled?: boolean
  text?: string
  loading?: boolean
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
      &>input {
        @apply hidden;
      }

      .v-switch-status {
        @apply w-11 h-6 p-0.5 grid grid-cols-2 bg-gray-500 rounded-full transition-colors duration-300 ease-in-out;

        .v-switch-num {
          @apply transition-all w-full h-full content-[''] bg-white rounded-full;
        }
      }

      &:has(:checked) {
        .v-switch-status {
          @apply bg-blue-500;

          .v-switch-num {
            @apply translate-x-full;
          }

        }
      }
    }
  }
</style>
