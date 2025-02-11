<template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="space-y-2">
      <template v-for="color in colors" :key="color">
        <VAlert
          title="This is alert title"
          subtitle="This is alert subtitle"
          :color="color"
          :variant="variant"
          closeable
        />
      </template>
    </VContainer>
  </template>
</template>

<script lang="ts" setup>
const { colors, sizes, src, variants } = useVuiTest()
</script>

<style lang="scss">

</style>
