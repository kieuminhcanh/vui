<template>
  <VApp layout="basic">
    <template #header>
      <VNavbar>
        <template #start>
          <VAvatar src="https://flowbite.com/docs/images/logo.svg" size="md" />
        </template>
        <template #default>
          <input
            type="text"
            class="input input-ghost"
            placeholder="Search..."
          >
          <VButton variant="text" color="primary">
            Home
          </VButton>
          <VButton color="primary">
            API
          </VButton>
          <VButton variant="text" color="primary">
            About us
          </VButton>
        </template>
        <template #end>
          <VButton variant="text" color="secondary">
            Home
          </VButton>
          <VButton variant="text" color="secondary">
            API
          </VButton>
          <VButton variant="text" color="secondary">
            About us
          </VButton>
        </template>
      </VNavbar>
    </template>
    <template #sidebar>
      <VSidebar
        variant="outlined"
        color="primary"
      >
        <VNavbar color="primary" shadow="none">
          Components
        </VNavbar>
        <VList>
          <template v-for="page in pages" :key="page.path">
            <VListItem
              :title="page.name?.toString()"
              icon="mdi:map-marker"
              :to="page.path"
              class="capitalize"
            />
          </template>
        </VList>
      </VSidebar>
    </template>
    <NuxtPage />
  </VApp>
</template>

<script lang="ts" setup>
const router = useRouter()
const pages = router.getRoutes().toSorted((a, b) => a.path.localeCompare(b.path))
</script>

<style>
@reference "../../src/runtime/styles/index.css";
</style>
