<template>
  <VContainer>
    <VBreadcrumbs
      :items="[
        { text: 'Home', to: '/' },
        { text: 'Accordion', to: '/accordion' },
        { text: 'Avatar', to: '/avatar' },
      ]"
      variant="text"
      color="primary"
    />
  </VContainer>
</template>

<script lang="ts" setup>
import { useVuiTest } from '#vui/composables/useVuiTest'

definePageMeta({
  layout: 'blank',
})

const { sizes: _sizes, src: _src, variants: _variants } = useVuiTest()
</script>

<style lang="scss"></style>
