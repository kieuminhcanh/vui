<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer class="space-y-4">
    <!-- <VSheet
      v-hover="(value) => isHovered = value"
      class="w-full h-30"
      color="error"
      variant="solid"
    >
      Hello
    </VSheet>
    {{ isHovered }} -->
    <VHover v-slot="{ isHovering }">
      <VSheet
        class="w-full h-30"
        color="error"
        variant="solid"
      >
        {{ isHovering }}
      </VSheet>
    </VHover>

    <!-- <VSelect
      v-model="country"
      :items="['United States', 'Canada', 'Mexico']"
      placeholder="Select country"
      clearable
      chip
    />
    <div>
      {{ country }}
    </div>
    <VSelect
      v-model="countries"
      :items="['United States', 'Canada', 'Mexico']"
      placeholder="Select country"
      clearable
      multiple
    />
    {{ countries }}
    <VSelect
      v-model="countries"
      :items="['United States', 'Canada', 'Mexico']"
      placeholder="Select country"
      clearable
      chip
      multiple
    />

    {{ item }}
    <VSelect
      v-model="item"
      :items="[
        { value: 'us', text: 'United States' },
        { value: 'canada', text: 'Canada' },
        { value: 'mexico', text: 'Mexico' },
      ]"
      return-object
      placeholder="Select country"
      clearable
    />
    {{ items }}
    <VSelect
      v-model="items"
      :items="[
        { value: 'us', text: 'United States' },
        { value: 'canada', text: 'Canada' },
        { value: 'mexico', text: 'Mexico' },
      ]"
      return-object
      placeholder="Select country"
      clearable
      multiple
    /> -->
  </VContainer>
</template>

<script lang="ts" setup>
import { vHover } from '#vui/directives'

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
