<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer>
    <VImage :src="src" />
  </VContainer>
  <VContainer>
    {{ src }}
    <VButton @click="onChange">
      Change Image
    </VButton>
  </VContainer>
</template>

<script lang="ts" setup>
// import { useVuiTest } from '#vui/composables/useVuiTest'

definePageMeta({
  layout: 'blank',
})

const state = reactive({
  width: 100,
  height: 100,
  timestamp: new Date().getTime(),
})

const src = computed(() => `https://picsum.photos/${state.width}/${state.height}?time=${state.timestamp}`)

function onChange() {
  state.timestamp = new Date().getTime()
  // state.width += -1000000
  // state.height += -1000000
}
</script>

<style lang="scss"></style>
