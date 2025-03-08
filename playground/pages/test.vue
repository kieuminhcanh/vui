<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-y-4">
    <VTextarea
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
      auto-grow
      :max-height="300"
    />
    <VSelect
      :items="['US', 'Mexico', 'Canada']"
      clearable
      loading
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
  </VContainer>
  <VContainer class="space-y-4">
    <h1>Input Size</h1>
    <VInput
      v-model="country"
      size="xs"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
    <VInput
      v-model="country"
      size="sm"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
    <VInput
      v-model="country"
      size="md"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
    <VInput
      v-model="country"
      size="lg"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
    <VInput
      v-model="country"
      size="xl"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
    <VInput
      v-model="country"
      size="2xl"
      clearable
      :start-button="{ icon: '$calendar' }"
      :start-outer-button="{ icon: '$checkboxOn' }"
      :end-button="{ icon: '$checkboxOff' }"
      :end-outer-button="{ icon: '$eyeDropper' }"
    />
  </VContainer>
  <h1>Button Size</h1>
  <VContainer class="space-x-4">
    <VButton icon="$calendar" size="xs" variant="solid" color="primary">
      Extra Small
    </VButton>
    <VButton icon="$calendar" size="sm" variant="solid" color="primary">
      Small
    </VButton>
    <VButton icon="$calendar" size="md" variant="solid" color="primary">
      Medium
    </VButton>
    <VButton icon="$calendar" size="lg" variant="solid" color="primary">
      Large
    </VButton>
    <VButton icon="$calendar" size="xl" variant="solid" color="primary">
      Extra Large
    </VButton>
    <VButton icon="$calendar" size="2xl" variant="solid" color="primary">
      Extra Extra Large
    </VButton>
  </VContainer>
  <!-- <h1>Icon Size</h1>
    <VContainer>
      <VIcon icon="$calendar" />
      <VIcon icon="$calendar" size="xs" />
      <VIcon icon="$calendar" size="sm" />
      <VIcon icon="$calendar" size="md" />
      <VIcon icon="$calendar" size="lg" />
      <VIcon icon="$calendar" size="xl" />
      <VIcon icon="$calendar" size="2xl" />
    </VContainer>
    <h1>Avatar Size</h1>
    <VContainer>
      <VAvatar icon="$calendar" />
      <VAvatar icon="$calendar" size="xs" />
      <VAvatar icon="$calendar" size="sm" />
      <VAvatar icon="$calendar" size="md" />
      <VAvatar icon="$calendar" size="lg" />
      <VAvatar icon="$calendar" size="xl" />
      <VAvatar icon="$calendar" size="2xl" />
      <VAvatar icon="$calendar" size="2xl" color="primary" />
    </VContainer>
    <h1>Avatar Size</h1>
    <VContainer>
      <img src="https://picsum.photos/100/50">
      <VAvatar src="https://picsum.photos/50/100" />
      <VAvatar :src="src" size="xs" />
      <VAvatar :src="src" size="sm" />
      <VAvatar :src="src" size="md" />
      <VAvatar :src="src" size="lg" />
      <VAvatar :src="src" size="xl" />
      <VAvatar :src="src" size="2xl" />
      <VAvatar src="https://picsum.photos/100/50" size="2xl" color="primary" />
    </VContainer> -->
  <h1>Button Size</h1>
  <VContainer>
    <VButton avatar="https://picsum.photos/100/50" size="xs" text="Button" variant="outlined" />
    <VButton icon="$calendar" size="sm" text="Button" variant="outlined" />
    <VButton icon="$calendar" size="md" text="Button" variant="outlined" />
    <VButton icon="$calendar" size="lg" text="Button" variant="outlined" />
    <VButton icon="$calendar" size="xl" text="Button" variant="outlined" />
    <VButton avatar="https://picsum.photos/100/50" size="2xl" text="Button" variant="outlined" />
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
const { colors, variants, src } = useVuiTest()
</script>

<style></style>
