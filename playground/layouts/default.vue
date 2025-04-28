<template>
  <div class="flex divide-x">
    <div class="flex flex-col p-4 space-y-2">
      <template
        v-for="page in pages"
        :key="page.path"
      >
        <NuxtLink :to="page.path" class="capitalize">{{ page.name?.toString() }}</NuxtLink>
      </template>
    </div>
    <div class="grow ">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>
const router = useRouter()
const pages = router.getRoutes().filter(a => a.path).toSorted((a, b) => a.path.localeCompare(b.path))
</script>

<style>
</style>
