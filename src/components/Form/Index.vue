<template>
  <form class="v-form" :data-ui="useDataUi({ direction })" @submit="onSubmit">
    <slot v-bind="state" />
  </form>
</template>

<script lang="ts" setup>
import { reactive } from "vue";
import { useDataUi } from "#vui/composables";

export interface FormProps {
  direction?: "horizontal" | "vertical";
  onSubmit?: (event: Event) => Promise<unknown>;
}

const props = defineProps<FormProps>();

const state = reactive({
  loading: false,
});

function onSubmit(event: Event) {
  event.preventDefault();
  state.loading = true;
  return Promise.resolve(props.onSubmit?.(event)).finally(() => (state.loading = false));
}
</script>

<style>
@reference '../../styles/theme.css';

@layer base {
  .v-form,
  .v-form-container {
    @apply grid;

    grid-template-columns: auto 1fr;

    > * {
      @apply grid-cols-subgrid col-span-full;
    }
  }
}
</style>
