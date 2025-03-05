<template>
  <slot v-if="mounted" />
</template>

<script lang="ts" setup>
import { useMounted } from '@vueuse/core'

const mounted = useMounted()
</script>

<style lang="scss">

</style>
