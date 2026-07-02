<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Breadcrumbs</h1>

    <VCard title="Basic Breadcrumbs" shadow="sm" rounded="lg" class="bg-white">
      <VBreadcrumbs :items="simpleItems" />
    </VCard>

    <VCard title="With Icons" shadow="sm" rounded="lg" class="bg-white">
      <VBreadcrumbs :items="iconItems" />
    </VCard>

    <VCard title="Custom Separator" shadow="sm" rounded="lg" class="bg-white">
      <VBreadcrumbs :items="simpleItems" separator="-" />
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
const simpleItems = [
  { text: "Home", href: "/" },
  { text: "Components", href: "/components" },
  { text: "Breadcrumbs", disabled: true },
];

const iconItems = [
  { text: "Dashboard", href: "/", icon: "$home" },
  { text: "Settings", href: "/components", icon: "$settings" },
  { text: "Profile", disabled: true },
];
</script>
