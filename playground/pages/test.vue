<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-y-7">
    <VSelect
      placeholder="Input Name"
      variant="tonal"
      color="default"
      size="md"
      :items="colors"
      name="Name"
    />
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const { colors } = useVuiTest()
</script>

<style></style>
