<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VContainer>
      <VCard
        title="Noteworthy technology acquisitions 2021"
        text="Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order."
        src="https://picsum.photos/300/200"
      >
        <template #footer>
          <VButton color="primary">
            Go somewhere
          </VButton>
        </template>
      </VCard>
    </VContainer>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>

<style lang="scss"></style>
