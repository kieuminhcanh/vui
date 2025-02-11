<template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex space-x-4">
      <VAvatar
        v-for="size in sizes"
        :key="`${variant}-${size}`"
        :size="size"
        :src="src"
        :variant="variant"
      />
    </VContainer>
  </template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex space-x-4">
      <VAvatar
        v-for="color in colors"
        :key="`${variant}-${color}`"
        :color="color"
        icon="$calendar"
        :variant="variant"
      />
    </VContainer>
  </template>
</template>

<script lang="ts" setup>
const { sizes, src, variants, colors } = useVuiTest()
</script>

<style lang="scss">

</style>
