<template>
  <template v-for="variant in variants" :key="variant">
    <VContainer>
      <VAccordions>
        <template v-for="color in colors" :key="color">
          <VAccordionsItem
            title="This is title"
            subtitle="This is subtitle"
            :color="color"
            :variant="variant"
          >
            <p>This is content</p>
          </VAccordionsItem>
        </template>
      </VAccordions>
    </VContainer>
  </template>
</template>

<script lang="ts" setup>
const { colors, variants } = useVuiTest()
</script>

<style lang="scss">

</style>
