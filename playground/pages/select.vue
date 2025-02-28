<template>
  <VContainer>
    <VSheet class="w-1/2 space-y-4">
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
    </VSheet>
  </VContainer>
</template>

<script lang="ts" setup>
const { variants, colors } = useVuiTest()
</script>

<style lang="scss">

</style>
