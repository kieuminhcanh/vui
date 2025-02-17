<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VNavbar v-if="showNavbar">
      This is navbar 1
    </VNavbar>
    <VNavbar v-if="showNavbar">
      This is navbar 2
    </VNavbar>
    <VSidebar :order="order">
      This is sidebar 1
    </VSidebar>
    <VSidebar>
      This is sidebar 2
    </VSidebar>
    <VMain>
      <VContainer>
        <VButton @click="showNavbar=!showNavbar">
          Hide Navbar
        </VButton>
        <VButton @click="order--">
          Order--
        </VButton>
      </VContainer>
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const showNavbar = ref(true)
const order = ref(0)
</script>

<style lang="scss"></style>
