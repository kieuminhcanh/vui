<template>
  <VApp>
    <VNavbar shadow="sm" rounded="none" size="md" class="bg-white">
      <template #start>
        <VButton to="/" size="sm">
          <span class="text-lg font-bold tracking-tight">VUI</span>
          <span class="text-lg text-gray-400">Playground</span>
        </VButton>
      </template>
      <template #end>
        <VButton
          href="https://github.com/kieuminhcanh/vui"
          target="_blank"
          text="GitHub"
          variant="outlined"
          size="xs"
          rounded="full"
          color="gray-500"
        />
      </template>
    </VNavbar>

    <VSidebar class="bg-white border-e border-gray-200 overflow-y-auto">
      <VList>
        <VListItem to="/" text="Home" :active="route.path === '/'" />
        <VListItem to="/components" text="All components" :active="route.path === '/components'" />
      </VList>
      <VDivider />
      <p class="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Components
      </p>
      <VList>
        <VListItem
          v-for="demo in demoRoutes"
          :key="demo.path"
          :to="demo.path"
          :text="demo.name"
          :active="route.path === demo.path"
          active-color="primary"
        />
      </VList>
    </VSidebar>

    <VMain class="overflow-y-auto bg-gray-50">
      <RouterView />
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const demoRoutes = router
  .getRoutes()
  .filter((r) => r.path.startsWith("/components/"))
  .map((r) => ({ path: r.path, name: r.path.split("/").pop()! }))
  .sort((a, b) => a.name.localeCompare(b.name));
</script>
