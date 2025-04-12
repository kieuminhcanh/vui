<template>
  <div>{{ props.data }}</div>
</template>

<script setup lang="ts" generic="T">
import { defineProps } from 'vue'

export interface GTestProps<T> {
  data: T
  field: keyof T
}

const props = defineProps<GTestProps<T>>()

// Component logic using props.data
</script>
