<template>
  <div class="flex items-center gap-2">
    <KAvatar :src="avatar" :icon="icon" :alt="title" />
    <div class="font-medium">
      <div>{{ title }}</div>
      <div class="text-sm opacity-70">
        {{ subtitle }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import KAvatar from './Avatar.vue'

defineProps<Partial<{
  title: string
  subtitle: string
  avatar: string
  icon: string
}>>()
</script>

<style lang="scss">

</style>
