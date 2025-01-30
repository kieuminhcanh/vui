<template>
  <div>
    <slot name="title">
      <h1 class="title">
        {{ title }}
      </h1>
    </slot>
    <slot name="subtitle">
      <p class="subtitle">
        {{ subtitle }}
      </p>
    </slot>
    <span>{{ text }}</span>
  </div>
</template>

<script lang="ts" setup>
export interface ContentProps {
  title?: string
  subtitle?: string
  text?: string
}

defineProps<ContentProps>()
</script>

<style lang="scss">

</style>
