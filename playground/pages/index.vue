<template>
  <KContainer
    class="space-x-2"
    width="screen"
  >
    <KBreadcrumbs
      :items="[
        { text: 'Item 1', to: '/test' },
        { text: 'Item 2', to: '/test' },
        { text: 'Item 2', to: '/test' },
        { text: 'Item 2', to: '/test' },
        { text: 'Item 2', to: '/test' },
      ]"
    />
  </KContainer>
</template>

<script lang="ts" setup>
</script>

<style lang="scss"></style>
