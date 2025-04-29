<template>
  <div class="h-screen w-screen">
    <div class="container mx-auto">
      <div class="flex items-center space-x-4">
        <VBaseIcon icon="$checkboxOff" />
        <VBaseIcon icon="$clear" />
        <VIcon icon="$clear" />
        <VAvatar icon="$clear" />
        <VButton icon="$clear" text="Clear" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
