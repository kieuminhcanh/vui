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
          :start-icon="{ icon: '$calendar' }"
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

const { colors, variants } = useVuiTest()
</script>

<style></style>
