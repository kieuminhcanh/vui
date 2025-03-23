<template>
  <div>{{ text }} {{ size }} {{ color }}</div>
</template>

<script lang="ts" setup>
export interface TestProps {
  text?: string
  size?: number
  color?: string
}

withDefaults(defineProps<TestProps>(), {
  size: 16,
  color: 'red',
})
</script>

<style lang="scss">

</style>
