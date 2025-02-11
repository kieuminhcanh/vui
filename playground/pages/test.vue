<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VDock position="top" :order="2">
      <VNavbar>This is navbar {{ state.top }}</VNavbar>
    </VDock>
    <VDock position="top" :order="0">
      <VNavbar>This is navbar {{ state.top }}</VNavbar>
    </VDock>
    <VDock position="top" :order="1">
      <VNavbar>This is navbar {{ state.top }}</VNavbar>
    </VDock>
    <VDock position="left" :order="state.left1">
      <VNavbar>This is sidebar left 1 - order {{ state.left1 }}</VNavbar>
    </VDock>
    <VDock position="left" :order="state.left2">
      <VNavbar>This is sidebar left 2 - order {{ state.left2 }}</VNavbar>
    </VDock>
    <VDock position="left" :order="state.left3">
      <VNavbar>This is sidebar left 3 - order {{ state.left3 }}</VNavbar>
    </VDock>
    <VDock position="right" :order="state.right1">
      <VNavbar>This is sidebar right 1 {{ state.right1 }}</VNavbar>
    </VDock>
    <VDock position="right" :order="state.right2">
      <VNavbar>This is sidebar right 2 {{ state.right2 }}</VNavbar>
    </VDock>
    <VDock position="right" :order="state.right3">
      <VNavbar>This is sidebar right 3 {{ state.right3 }}</VNavbar>
    </VDock>
    <VDock position="bottom" :order="state.bottom">
      <VNavbar>This is bottom bar {{ state.bottom }}</VNavbar>
    </VDock>
    <VDock position="bottom" :order="state.bottom">
      <VNavbar>This is bottom bar {{ state.bottom }}</VNavbar>
    </VDock>
    <VDock position="bottom" :order="state.bottom">
      <VNavbar>This is bottom bar {{ state.bottom }}</VNavbar>
    </VDock>
    <VDock position="bottom" :order="state.bottom">
      <VNavbar>This is bottom bar {{ state.bottom }}</VNavbar>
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
  bottom: 0,
})
</script>

<style lang="scss"></style>
