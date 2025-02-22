<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VSheet
    :color="color"
    variant="solid"
    aspect="square"
    hover="true"
    title="Hello World"
    class="w-40 h-40 mx-auto"
  >
    Hello World
  </VSheet>
  <button @click="onClick">
    Primary
  </button>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const color = ref('primary')
function onClick() {
  console.log('click')

  if (color.value === 'primary') {
    color.value = 'secondary'
  }
  else {
    color.value = 'primary'
  }
}
</script>

<style lang="scss"></style>
