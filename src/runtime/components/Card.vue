<template>
  <div
    class="kcard "
    :class="{
      [`w-${width}`]: width,
      [`rounded${`-${rounded}`}`]: rounded,
      ['divide-y']: divider,
    }"
  >
    <div v-if="$slots.header" class="kcard-header" :class="ui?.header">
      <slot name="header" :expand="toggle" :is-expand="isExpand" />
    </div>
    <TransitionGroup name="expand-y">
      <div
        v-if="$slots.default && isExpand"
        class="kcard-body"
        :class="ui?.body"
      >
        <slot />
      </div>
      <div
        v-if="$slots.footer && isExpand"
        class="kcard-footer"
        :class="ui?.footer"
      >
        <slot name="footer" />
      </div>
    </TransitionGroup>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  width?: string | number
  rounded?: string
  divider?: boolean
  ui?: {
    header?: string
    body?: string
    footer?: string
  }
}>()

const isExpand = defineModel('expand', {
  type: Boolean,
  default: true,
})

function toggle() {
  isExpand.value = !isExpand.value
}
</script>

<style scoped>

</style>
