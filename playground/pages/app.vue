<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp>
    <VNavbar :order="2">
      Navbar 2
    </VNavbar>
    <VNavbar :order="0">
      Navbar 0
    </VNavbar>
    <VNavbar :order="1">
      Navbar 1
    </VNavbar>
    <VSidebar
      variant="tonal"
      color="primary"
      position="left"
      :order="state.left1"
    >
      <VNavbar>Sidebar 1</VNavbar>
    </VSidebar>
    <VSidebar
      v-model="state.showModal"
      v-model:drawer="state.drawer"
      variant="tonal"
      color="success"
      position="left"
      :order="state.left2"
    >
      <VNavbar>Sidebar 2</VNavbar>
    </VSidebar>
    <VSidebar
      variant="tonal"
      color="info"
      position="left"
      :order="state.left3"
    >
      <VNavbar>Sidebar 3</VNavbar>
    </VSidebar>
    <VSidebar
      variant="tonal"
      color="secondary"
      position="right"
      :order="state.right1"
    >
      <VNavbar>Sidebar</VNavbar>
    </VSidebar>
    <VSidebar
      variant="tonal"
      color="warning"
      position="right"
      :order="state.right2"
    >
      <VNavbar>Sidebar</VNavbar>
    </VSidebar>
    <VSidebar
      variant="tonal"
      color="error"
      position="right"
      :order="state.right3"
    >
      <VNavbar>Sidebar</VNavbar>
    </VSidebar>
    <VNavbar
      position="bottom"
      :order="state.bottom1"
    >
      This is bottom bar {{ state.bottom1 }}
    </VNavbar>
    <VNavbar
      position="bottom"
      :order="state.bottom2"
    >
      This is bottom bar {{ state.bottom2 }}
    </VNavbar>
    <VNavbar
      position="bottom"
      :order="state.bottom3"
    >
      This is bottom bar {{ state.bottom3 }}
    </VNavbar>
    <VNavbar
      position="bottom"
      :order="state.bottom4"
    >
      This is bottom bar {{ state.bottom4 }}
    </VNavbar>
    <VMain>
      <VContainer>
        <VButton variant="outlined" color="primary" @click="state.drawer = !state.drawer">
          Drawer
        </VButton>
        <VButton variant="outlined" color="primary" @click="state.showModal = !state.showModal">
          Toggle Model
        </VButton>
        <VButton @click="state.left1--">
          Left1--
        </VButton>
        <VButton @click="state.left1++">
          Left1++
        </VButton>
        <VButton @click="state.left2--">
          Left2--
        </VButton>
        <VButton @click="state.left2++">
          Left2++
        </VButton>
        <VButton @click="state.left3--">
          Left3--
        </VButton>
        <VButton @click="state.left3++">
          Left3++
        </VButton>
      </VContainer>
      <VContainer>
        <VButton @click="state.right1--">
          Right1--
        </VButton>
        <VButton @click="state.right1++">
          Right1++
        </VButton>
        <VButton @click="state.right2--">
          Right2--
        </VButton>
        <VButton @click="state.right2++">
          Right2++
        </VButton>
        <VButton @click="state.right3--">
          Right3--
        </VButton>
        <VButton @click="state.right3++">
          Right3++
        </VButton>
      </VContainer>
      <VContainer>
        <VButton @click="state.bottom1--">
          Bottom1--
        </VButton>
        <VButton @click="state.bottom1++">
          Bottom1++
        </VButton>
        <VButton @click="state.bottom2--">
          Bottom2--
        </VButton>
        <VButton @click="state.bottom2++">
          Bottom2++
        </VButton>
        <VButton @click="state.bottom3--">
          Bottom3--
        </VButton>
        <VButton @click="state.bottom3++">
          Bottom3++
        </VButton>
        <VButton @click="state.bottom4--">
          Bottom4--
        </VButton>
        <VButton @click="state.bottom4++">
          Bottom4++
        </VButton>
      </VContainer>
      <VContainer>
        <VSheet
          size="lg"
          variant="tonal"
          color="primary"
        >
          Hello
        </VSheet>
      </VContainer>
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const state = reactive({
  top: 0,
  left1: -1,
  left2: -2,
  left3: -3,
  right1: -1,
  right2: -2,
  right3: -3,
  bottom1: -1,
  bottom2: 0,
  bottom3: 0,
  bottom4: 0,
  drawer: false,
  showModal: true,
})
</script>

<style lang="scss"></style>
