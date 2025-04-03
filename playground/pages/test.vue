<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VCheckbox text="Click me" indeterminate loading disabled />
      <VButtonIcon icon="$upload" size="md" @click="onClick" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

function onClick() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 2000)
  })
}
</script>
