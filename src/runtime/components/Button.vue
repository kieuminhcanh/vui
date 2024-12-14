<template>
  <button
    type="button"
    class="kbutton"
    :disabled="props.loading || state.loading"
    v-bind="{ ...events }"
    :class="{ 'w-full': block }"
  >
    <Icon v-if="prependIcon" :name="prependIcon" />
    <Icon v-if="icon" name="i-mdi-loading" />
    <Icon v-if="loading || state.loading" name="i-mdi-loading" class="animate-spin" />
    <slot />
    <Icon v-if="appendIcon" :name="appendIcon" />
  </button>
</template>

<script lang="ts" setup>
defineEmits(['click'])
const props = defineProps<Partial<{
  icon: string
  appendIcon: string
  prependIcon: string
  loading: boolean
  block: boolean
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}>>()

const state = reactive({
  loading: false,
})

const events = {
  onClick,
}

function onClick(event: MouseEvent) {
  const callback = props.onClick?.(event)
  if (callback instanceof Promise && 'then' in callback) {
    state.loading = true
    callback.finally(() => state.loading = false)
  }
}
</script>

<style lang="scss">
  .kbutton {
    @apply disabled:cursor-not-allowed flex items-center gap-2 text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800;
  }
</style>
