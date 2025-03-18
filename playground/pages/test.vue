<template>
  <VApp>
    <VSidebar
      variant="tonal"
      color="primary"
      position="left"
    >
      <VNavbar>Sidebar 1</VNavbar>
    </VSidebar>
    <VSidebar
      v-model="state.showModal"
      v-model:drawer="state.drawer"
      variant="tonal"
      color="success"
      position="left"
    >
      <VNavbar>Sidebar 2</VNavbar>
    </VSidebar>
    <VMain>
      <VButton :text="`${state.showModal}`" @click="state.showModal=!state.showModal" />
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const state = reactive({
  showModal: true,
  drawer: undefined,
})
</script>
