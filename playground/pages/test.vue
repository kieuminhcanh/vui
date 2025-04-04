<template>
  <div class="container ">
    <div class="h-500 bg-amber-100 space-x-5 p-5">
      <VSwitch v-model="value" text="Toggle button" />
      <VSwitch v-model="value" text="Toggle button" :loading="value" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const value = ref(false)
</script>
