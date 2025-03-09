<template>
  <VButton text="Button" @click="onClick" />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

function onClick() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 1000)
  })
}
</script>

<style></style>
