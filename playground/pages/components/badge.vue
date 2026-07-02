<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Badge / Chip</h1>

    <VCard
      title="Badges"
      subtitle="Small status indicator badges"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      <div class="flex flex-wrap gap-4 items-center">
        <VBadge text="Default" />
        <VBadge text="Primary" color="primary" />
        <VBadge text="Success" color="success" />
        <VBadge text="Warning" color="warning" />
        <VBadge text="Error" color="error" />
      </div>
    </VCard>

    <VCard title="Closeable Badges" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4 items-center">
        <VBadge v-if="badge1" text="Dismiss me" color="primary" closeable @close="badge1 = false" />
        <VBadge
          v-if="badge2"
          text="Success Tag"
          color="success"
          closeable
          @close="badge2 = false"
        />
        <VButton
          v-if="!badge1 || !badge2"
          text="Reset Badges"
          size="xs"
          variant="outlined"
          @click="resetBadges"
        />
      </div>
    </VCard>

    <VCard
      title="Chips"
      subtitle="Compact components for representing input, attribute, or action"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      <div class="flex flex-wrap gap-4 items-center">
        <VChip text="Tonal Chip" color="primary" />
        <VChip text="Success Solid" color="success" variant="solid" />
        <VChip text="Warning Outlined" color="warning" variant="outlined" />
        <VChip text="With Icon" color="info" icon="$info" />
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const badge1 = ref(true);
const badge2 = ref(true);

const resetBadges = () => {
  badge1.value = true;
  badge2.value = true;
};
</script>
