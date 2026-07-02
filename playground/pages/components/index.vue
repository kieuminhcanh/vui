<template>
  <VContainer class="py-8 space-y-6">
    <div>
      <h1 class="text-3xl font-bold">Components</h1>
      <p class="mt-1 text-gray-500">Pick a component to see its live examples.</p>
    </div>
    <VRow class="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4">
      <VCol v-for="demo in demoRoutes" :key="demo.path" class="p-0">
        <VCard :title="demo.name" shadow="sm" rounded="lg" class="bg-white h-full">
          <template #footer>
            <VButton
              :to="demo.path"
              text="Open examples"
              end-icon="$next"
              variant="tonal"
              color="primary"
              size="sm"
              rounded="full"
            />
          </template>
        </VCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script lang="ts" setup>
import { useRouter } from "vue-router";

const router = useRouter();
const demoRoutes = router
  .getRoutes()
  .filter((r) => r.path.startsWith("/components/"))
  .map((r) => ({ path: r.path, name: r.path.split("/").pop()! }))
  .sort((a, b) => a.name.localeCompare(b.name));
</script>
