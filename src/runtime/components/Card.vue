<template>
  <div
    class="k-card"
    :class="{
      [`w-${width}`]: width,
      [`rounded${`-${rounded}`}`]: rounded,
      ['divide-y']: divider,
    }"
  >
    <div v-if="$slots.header" class="k-card-header" :class="ui?.header">
      <slot name="header">
        <h2 class="text-lg font-semibold">
          {{ title }}
        </h2>
        <span class="text-sm text-gray-500">
          {{ subtitle }}
        </span>
      </slot>
    </div>

    <Transition name="expand-y">
      <div
        v-if="$slots.default"
        class="k-card-body"
        :class="ui?.body"
      >
        <slot />
      </div>
    </Transition>
    <Transition name="expand-y">
      <div
        v-if="$slots.footer"
        class="k-card-footer"
        :class="ui?.footer"
      >
        <slot name="footer" />
      </div>
    </Transition>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  title?: string
  subtitle?: string
  width?: string | number
  rounded?: string
  divider?: boolean
  ui?: {
    header?: string
    body?: string
    footer?: string
  }
}>()
</script>

<style scoped>

</style>
