<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VDock
      position="top"
      :order="2"
    >
      <VNavbar>Navbar</VNavbar>
    </VDock>
    <VDock
      position="top"
      :order="0"
    >
      <VNavbar>Navbar</VNavbar>
    </VDock>
    <VDock
      position="top"
      :order="1"
    >
      <VNavbar>Navbar</VNavbar>
    </VDock>
    <VDock
      position="left"
      :order="state.left1"
    >
      <VSidebar
        variant="tonal"
        color="primary"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="left"
      :order="state.left2"
    >
      <VSidebar
        variant="tonal"
        color="success"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="left"
      :order="state.left3"
    >
      <VSidebar
        variant="tonal"
        color="info"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="right"
      :order="state.right1"
    >
      <VSidebar
        variant="tonal"
        color="secondary"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="right"
      :order="state.right2"
    >
      <VSidebar
        variant="tonal"
        color="warning"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="right"
      :order="state.right3"
    >
      <VSidebar
        variant="tonal"
        color="error"
      >
        <VNavbar>Sidebar</VNavbar>
      </VSidebar>
    </VDock>
    <VDock
      position="bottom"
      :order="state.bottom1"
    >
      <VNavbar>This is bottom bar {{ state.bottom1 }}</VNavbar>
    </VDock>
    <VDock
      position="bottom"
      :order="state.bottom2"
    >
      <VNavbar>This is bottom bar {{ state.bottom2 }}</VNavbar>
    </VDock>
    <VDock
      position="bottom"
      :order="state.bottom3"
    >
      <VNavbar>This is bottom bar {{ state.bottom3 }}</VNavbar>
    </VDock>
    <VDock
      position="bottom"
      :order="state.bottom4"
    >
      <VNavbar>This is bottom bar {{ state.bottom4 }}</VNavbar>
    </VDock>
    <VContainer>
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
})
</script>

<style lang="scss"></style>
