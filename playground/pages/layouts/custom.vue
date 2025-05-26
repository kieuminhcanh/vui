<template>
  <VApp layout="custom" :areas="['top top top', 'left main right']" :columns="['auto', '1fr', 'auto']" :rows="['auto', '1fr']">
    <VSidebar area="left">
      This is the left sidebar
    </VSidebar>
    <VNavbar area="top">
      <VButton>Home</VButton>
      <VButton>Products</VButton>
      <VButton>About us</VButton>
      <VButton>Contacts</VButton>
    </VNavbar>
    <VMain>
      <VContainer>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
        <VButton>Xin chào các bạn</VButton>
      </VContainer>
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>

<style></style>
