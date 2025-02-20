<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VNavbar>This is navbar 1</VNavbar>
  <VNavbar>This is navbar 2</VNavbar>
  <VNavbar>This is navbar 3</VNavbar>
  <VNavbar>
    <template #start>
      <VButton
        icon="$menu"
        variant="text"
        aspect="square"
        size="xs"
        @click="showSidebar = !showSidebar"
      />
      This is title
    </template>
  </VNavbar>

  <VDrawer v-model="showSidebar" position="right" />
  <VMain>
    This is main content
  </VMain>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const showNavbar = ref(true)
const showSidebar = ref(true)
const order = ref(0)
</script>

<style lang="scss"></style>
