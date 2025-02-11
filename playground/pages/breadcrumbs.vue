<template>
  <template v-for="variant in variants" :key="variant">
    <template v-for="color in colors" :key="color">
      <VContainer>
        <VBreadcrumbs
          :items="[
            { text: 'Home', to: '/' },
            { text: 'Accordion', to: '/accordion' },
            { text: 'Avatar', to: '/avatar' },
          ]"
          variant="text"
          :color="color"
        />
      </VContainer>
    </template>
  </template>
</template>

<script lang="ts" setup>
const { colors, variants } = useVuiTest()
</script>

<style lang="scss">

</style>
