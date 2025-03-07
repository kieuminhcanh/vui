<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer>
    <VTextarea />
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const isHovered = ref(false)

const country = ref('Canada')
const countries = ref()
const item = ref({ value: 'us', text: 'United States' })
const items = ref([{ value: 'canada', text: 'Canada' }])
// const { colors, variants, src } = useVuiTest()
</script>

<style></style>
