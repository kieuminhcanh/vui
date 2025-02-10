<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp layout="column">
    <template #header>
      <VNavbar>
        <VAvatar
          icon="$calendar"
          variant="tonal"
          color="primary"
        />
      </VNavbar>
    </template>
    <template #start>
      <VSidebar>
        <VList>
          <VListItem to="/layouts/basic" text="Basic Layout" />
          <VListItem to="/layouts/basic-with-sidebar" text="Basic with Sidebar" />
        </VList>
      </VSidebar>
    </template>
    <template #end>
      <VSidebar>
        <VList>
          <VListItem to="/layouts/basic" text="Basic Layout" />
          <VListItem to="/layouts/basic-with-sidebar" text="Basic with Sidebar" />
        </VList>
      </VSidebar>
    </template>
    <VContainer>
      This is content
    </VContainer>
    <template #footer>
      <VSheet
        color="primary"
        variant="tonal"
        class="text-secondary"
      >
        <VContainer>
          This is footer
        </VContainer>
      </VSheet>
    </template>
  </VApp>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>

<style lang="scss"></style>
