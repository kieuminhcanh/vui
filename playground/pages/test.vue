<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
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
  <VNavbar>
    This is navbar 2
  </VNavbar>
  <VSidebar

    color="primary"
    variant="solid"
  >
    This is sidebar 1
  </VSidebar>
  <VSidebar
    v-model="showSidebar"
    color="secondary"
    variant="solid"
    :order="1"
  >
    This is sidebar 2
  </VSidebar>
  <VMain>
    <VOverlay animation="slide-right">
      <h1>Hello</h1>
    </VOverlay>
    <VLayout>
      <VNavbar>
        This is navbar 3
      </VNavbar>
      <VNavbar>
        This is navbar 4 d
      </VNavbar>
      <VSidebar color="primary" variant="solid">
        This is sidebar 3
      </VSidebar>
      <VSidebar color="secondary" variant="solid">
        This is sidebar 4
      </VSidebar>
      <VMain>
        This is main content
      </VMain>
    </VLayout>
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
