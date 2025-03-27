<template>
  <div>{{ text }} {{ size }} {{ color }}</div>
</template>

<script lang="ts" setup>
import { msg } from 'virtual:vui'

export interface TestProps {
  text?: string
  size?: number
  color?: string
}

withDefaults(defineProps<TestProps>(), {
  size: 16,
  color: 'red',
})

console.log(msg)
</script>

<style lang="scss">

</style>
