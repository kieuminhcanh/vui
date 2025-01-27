<template>
  <KContainer full>
    <KButton @click="openSidebar=!openSidebar">
      Show Sidebar
    </KButton>
  </KContainer>
</template>

<script lang="ts" setup>
const openSidebar = ref(false)
</script>

<style>

</style>
