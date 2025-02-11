<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VContainer>
      <VButtonGroup
        variant="tonal"
        color="primary"
        divider="x"
      >
        <VButton>Button 1</VButton>
        <VButton>Button 2</VButton>
        <VButton>Button 3</VButton>
      </VButtonGroup>
      <VButtonGroup
        variant="tonal"
        color="primary"
        direction="vertical"
        divider="y"
      >
        <VButton>Button 1</VButton>
        <VButton>Button 2</VButton>
        <VButton>Button 3</VButton>
      </VButtonGroup>
    </VContainer>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>

<style lang="scss"></style>
