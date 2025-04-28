<template>
  <div class="h-screen w-screen">
    <div class="container mx-auto">
      <div class="flex items-center space-x-4">
        <VBaseButton @click="text = Math.random().toString()">
          Base Button {{ text }}
        </VBaseButton>
        <VButton @click="text = Math.random().toString()">
          Button Defaults {{ text }}
        </VButton>
        <VButton color="success" :text="`Button custom props: ${text}`" @click="text = Math.random().toString()" />
        <VBaseAvatar size="md" />
        <VAvatar src="https://placehold.co/400x400?font=roboto" />
        <VAlert color="error" text="This is an error alert" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const text = ref('Hello world')
</script>
