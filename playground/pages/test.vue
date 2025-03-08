<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-y-4">

    <VTextarea clearable  auto-grow
      icon-end-outer="$checkboxIndeterminate" icon-start="$checkboxOn" icon-end="$info" :max-height="300" />
    <VInput clearable />
    <VSelect :items="['US', 'Mexico', 'Canada']" clearable loading icon-start-outer="$calendar"
      icon-end-outer="$checkboxIndeterminate" icon-start="$checkboxOn" icon-end="$info" />

  </VContainer>
</template>

<script
  lang="ts"
  setup
>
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
