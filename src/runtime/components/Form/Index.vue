<template>
  <form
    v-bind="useVuiBind(props, {
      defaultProps: events,
    })"
    class="v-form"
  >
    <slot v-bind="state" />
  </form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useVuiBind, useVuiDefaults } from '#vui/composables'

export interface FormProps {
  direction?: 'horizontal' | 'vertical'
  onSubmit?: (event: Event) => Promise<unknown>
}

const props = withDefaults(defineProps<FormProps>(), useVuiDefaults('Form'))

const state = reactive({
  loading: false,
})

const events = {
  onSubmit: (event: Event) => {
    event.preventDefault()
    state.loading = true
    return Promise.all([props.onSubmit].map(fn => fn?.(event))).finally(() => state.loading = false)
  },
}
</script>

<style>
  @reference '../../styles/index.css';

  @layer base {
    .v-form, .v-form-container {
      @apply grid;

      grid-template-columns: auto 1fr;

      > * {
        @apply grid-cols-subgrid col-span-full;
      }
    }
  }
</style>
