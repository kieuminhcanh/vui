<template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex items-end justify-center space-x-1">
      <template v-for="size in sizes" :key="size">
        <VButton
          icon="$calendar"
          color="default"
          :size="size"
          :variant="variant"
          icon-only
        />
      </template>
    </VContainer>
  </template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex items-center justify-center space-x-1">
      <template v-for="size in sizes" :key="size">
        <VButton
          icon="$calendar"
          color="default"
          :size="size"
          :variant="variant"
          text="Button"
        />
      </template>
    </VContainer>
  </template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex items-center justify-center space-x-1">
      <template v-for="color in colors" :key="color">
        <VButton
          icon="$calendar"
          :color="color"
          :variant="variant"
          text="Button"
        />
      </template>
    </VContainer>
  </template>
  <template v-for="variant in variants" :key="variant">
    <VContainer class="flex items-center justify-center space-x-1">
      <template v-for="color in colors" :key="color">
        <VButton
          :avatar="src"
          :color="color"
          :variant="variant"
          text="Button"
        />
      </template>
    </VContainer>
  </template>
</template>

<script lang="ts" setup>
const { colors, sizes, src, variants } = useVuiTest()
</script>
