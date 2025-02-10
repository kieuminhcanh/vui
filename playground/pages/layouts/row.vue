<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp layout="row">
    <template #header>
      <VNavbar>
        <VAvatar
          icon="$calendar"
          variant="tonal"
          color="primary"
        />
      </VNavbar>
    </template>
    <template #sidebar>
      <VSidebar>
        <VList>
          <VListItem to="/layouts/basic" text="Basic Layout" />
          <VListItem to="/layouts/basic-with-sidebar" text="Basic with Sidebar" />
        </VList>
      </VSidebar>
    </template>
    This is body content
    <template #end>
      <VSidebar>
        <VList>
          <VListItem to="/layouts/basic" text="Basic Layout" />
          <VListItem to="/layouts/basic-with-sidebar" text="Basic with Sidebar" />
        </VList>
      </VSidebar>
    </template>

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
