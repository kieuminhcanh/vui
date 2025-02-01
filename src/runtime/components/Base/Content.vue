<template>
  <div>
    <b v-if="$slots.title">
      <slot name="title">{{ title }}</slot>
    </b>

    <p v-if="$slots.subtitle">
      <slot name="subtitle">
        {{ text }}
      </slot>
    </p>

    <p v-if="$slots.default">
      <slot>{{ text }}</slot>
    </p>
  </div>
</template>

<script lang="ts" setup>
export interface BaseContentProps {
  title?: string
  subtitle?: string
  text?: string
}

defineProps<BaseContentProps>()
</script>

<style lang="scss">

</style>
