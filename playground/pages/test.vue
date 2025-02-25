<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VContainer>
    <VForm
      v-slot="{ loading }"
      @submit="onSubmit"
    >
      <input
        v-model="form.name"
        type="text"
      >
      <VButton
        :loading="loading"
        type="submit"
      >
        Submit
      </VButton>
    </VForm>
  </VContainer>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const form = reactive({
  name: '',
})

function onSubmit() {
  return new Promise(res => setTimeout(() => res('p1'), 1000))
}
</script>

<style lang="scss"></style>
