<template>
  <VContainer>
    <VSheet class="w-1/2 space-y-4">
      <template
        v-for="variant in variants"
        :key="variant"
      >
        <VInput
          placeholder="Name"
          :variant="variant"
          color="default"
          size="md"
        />
      </template>
    </VSheet>
    <VSheet class="w-1/2 space-x-4">
      <template
        v-for="variant in variants"
        :key="variant"
      >
        <VButton
          placeholder="Name"
          :variant="variant"
          color="default"
          size="md"
          text="Button"
        />
      </template>
    </VSheet>
  </VContainer>
</template>

<script lang="ts" setup>
const { variants } = useVuiTest()
</script>

<style lang="scss"></style>
