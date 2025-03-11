<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <VButton :avatar="src" variant="outlined" size="2xl" />
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const { src } = useVuiTest()

function onClick() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 1000)
  })
}
</script>

<style></style>
