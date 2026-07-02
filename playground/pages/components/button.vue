<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Button</h1>

    <VCard title="Variants" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4 items-center">
        <VButton v-for="v in variants" :key="v" :variant="v" :text="v" color="primary" />
      </div>
    </VCard>

    <VCard title="Colors (theme + palette)" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4 items-center">
        <VButton v-for="c in colors" :key="c" :color="c" :text="c" variant="solid" rounded="full" />
      </div>
    </VCard>

    <VCard title="Sizes" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4 items-center">
        <VButton v-for="s in sizes" :key="s" :size="s" :text="s" variant="outlined" />
      </div>
    </VCard>

    <VCard title="With icons / states" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4 items-center">
        <VButton icon="$search" text="Search" variant="tonal" color="primary" />
        <VButton end-icon="$next" text="Next" variant="solid" color="primary" rounded="full" />
        <VButton text="Disabled" variant="solid" color="primary" disabled />
        <VButton text="Async click" variant="outlined" color="success" :on-click="fakeWork" />
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
const variants = ["text", "tonal", "outlined", "solid"] as const;
const colors = ["primary", "success", "warning", "error", "amber-600", "gray-500"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const fakeWork = () => new Promise((resolve) => setTimeout(resolve, 1500));
</script>
