<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-y-7">
    <template
      v-for="variant in variants"
      :key="variant"
    >
      <VSelect
        placeholder="Input Name"
        :variant="variant"
        color="default"
        size="md"
        :items="colors"
        name="Name"
      />
    </template>
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const { colors, variants } = useVuiTest()
</script>

<style></style>
