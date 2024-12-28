<template>
  <button
    type="button"
    class="k-button ripple"
    :disabled="props.loading || state.loading"
    v-bind="{ ...events }"
    :class="classes"
  >
    <Icon v-if="prependIcon" :name="prependIcon" />
    <Icon v-if="icon" :name="icon" />
    <Icon v-if="loading || state.loading" name="i-mdi-loading" class="animate-spin" />
    <slot>
      {{ text }}
    </slot>
    <Icon v-if="appendIcon" :name="appendIcon" />
  </button>
</template>

<script lang="ts" setup>
import { computed, reactive } from 'vue'

defineEmits(['click'])
const { color = 'default', ...props } = defineProps<Partial<{
  icon: string
  appendIcon: string
  prependIcon: string
  loading: boolean
  block: boolean
  text: string
  color: string
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}>>()

const state = reactive({
  loading: false,
})

const classes = computed(() => ({
  [`bg-${color}`]: color,
  [`text-${color}-surface`]: color,
  'w-full': props.block,
}))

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
