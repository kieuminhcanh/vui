<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-x-2 space-y-4">
    <template
      v-for="variant in variants"
      :key="variant"
    >
      <template
        v-for="color in colors"
        :key="color"
      >
        <VChip
          :start-icon="{ src: src }"
          :end-icon="{ icon: '$complete' }"
          :variant="variant"
          :color="color"
          text="Default Chip"
          closable
        />
      </template>
    </template>
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const { colors, variants, src } = useVuiTest()
</script>

<style></style>
