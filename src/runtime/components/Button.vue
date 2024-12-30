<template>
  <component
    :is="tag"
    :type="type"
    class="k-button"
    :disabled="props.loading || state.loading"
    v-bind="{ ...events, to: to }"
    :class="classes"
  >
    <!-- <div class="bg-red-100 aspect-square"> -->
    <!-- <Icon v-if="prependIcon" :name="prependIcon" /> -->
    <Icon
      v-if="icon"
      :name="icon"
      class="shrink-0 size-6"
    />
    <!-- <Icon v-if="loading || state.loading" name="i-mdi-loading" class="animate-spin" /> -->
    <!-- </div> -->
    <div v-if="$slots.default || text">
      <slot>
        {{ text }}
      </slot>
    </div>
    <Icon v-if="appendIcon" :name="appendIcon" />
  </component>
</template>

<script lang="ts" setup>
import { computed, reactive } from 'vue'
import type { RouterLinkProps } from 'vue-router'
import type { ButtonVariant } from '../types'

defineEmits(['click'])

const { color = 'default', variant = 'solid', ...props } = defineProps<Partial<{
  icon: string
  appendIcon: string
  prependIcon: string
  loading: boolean
  block: boolean
  text: string
  color: string
  variant: ButtonVariant
  to: string | RouterLinkProps
  onClick?: (event: MouseEvent) => unknown | Promise<unknown>
}>>()

const tag = props.to ? 'router-link' : 'button'
const type = props.to ? undefined : 'button'

const state = reactive({
  loading: false,
})

const classes = computed(() => ({
  [`color-${color}`]: color,
  [`variant-${variant}`]: variant,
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
