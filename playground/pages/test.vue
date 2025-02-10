<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VDock position="top" :order="state.top">
      <VNavbar>This is navbar {{ state.top }}</VNavbar>
    </VDock>
    <VDock position="left" :order="state.left">
      <VNavbar>This is sidebar left {{ state.left }}</VNavbar>
    </VDock>
    <VDock position="right" :order="state.right">
      <VNavbar>This is sidebar right  {{ state.right }}</VNavbar>
    </VDock>
    <VDock position="bottom" :order="state.bottom">
      <VNavbar>This is bottom bar  {{ state.bottom }}</VNavbar>
    </VDock>
    <VContainer>
      <VButton @click="state.top--">
        Top--
      </VButton>
      <VButton @click="state.top++">
        Top++
      </VButton>
      <VButton @click="state.bottom--">
        Bottom--
      </VButton>
      <VButton @click="state.bottom++">
        Bottom++
      </VButton>
      <VButton @click="state.left--">
        Left--
      </VButton>
      <VButton @click="state.left++">
        Left++
      </VButton>
      <VButton @click="state.right--">
        Right--
      </VButton>
      <VButton @click="state.right++">
        Right++
      </VButton>
    </VContainer>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const state = reactive({
  top: -1,
  left: -1,
  right: -1,
  bottom: -1,
})
</script>

<style lang="scss"></style>
