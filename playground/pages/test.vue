<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer>
    <VSelect
      :items="['United States', 'Canada', 'Mexico']"
      placeholder="Select country"

      clearable
    />
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

// const { colors, variants, src } = useVuiTest()
</script>

<style></style>
