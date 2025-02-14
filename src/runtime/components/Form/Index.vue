<template>
  <form v-bind="{ ...events }">
    <slot v-bind="state" />
  </form>
</template>

<script lang="ts" setup>
defineEmits(['submit'])

const props = defineProps<Partial<{
  onSubmit: (event: Event) => unknown | Promise<unknown>
}>>()

const id = useId()

const state = reactive({
  loading: false,
})

const events = {
  id,
  onSubmit,
}

provide('form', state)

async function onSubmit(event: Event) {
  event.preventDefault()
  state.loading = true
  return Promise.all([props.onSubmit].map(fn => fn?.(event))).finally(() => state.loading = false)
}
</script>

<style lang="scss"></style>
