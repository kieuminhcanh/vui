<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Form controls</h1>

    <VCard title="Checkbox" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-8 items-center">
        <VCheckbox v-model="checked" text="Accept terms" color="primary" />
        <VCheckbox v-model:indeterminate="indeterminate" text="Indeterminate" color="amber-600" />
        <VCheckbox text="Disabled" disabled />
      </div>
    </VCard>

    <VCard title="Radio" shadow="sm" rounded="lg" class="bg-white">
      <VRadioGroup v-model="picked" :items="['One', 'Two', 'Three']" />
      <VChip :text="`Picked: ${picked}`" size="xs" color="primary" variant="tonal" class="mt-2" />
    </VCard>

    <VCard title="Switch" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-8 items-center">
        <VSwitch v-model="switched" text="Notifications" color="primary" />
        <VSwitch v-model="switched" text="Amber switch" color="amber-600" />
        <VSwitch text="Disabled" disabled />
      </div>
    </VCard>

    <VCard title="Input / Textarea" shadow="sm" rounded="lg" class="bg-white">
      <div class="grid gap-4 max-w-md">
        <VInput v-model="text" placeholder="Type something…" clearable variant="outlined" />
        <VTextarea v-model="longText" placeholder="Longer text…" :rows="3" variant="outlined" />
      </div>
    </VCard>

    <VCard title="Select" shadow="sm" rounded="lg" class="bg-white">
      <div class="grid gap-4 max-w-md">
        <VSelect
          v-model="fruit"
          :items="['Apple', 'Banana', 'Cherry']"
          placeholder="Pick a fruit"
          variant="outlined"
          clearable
        />
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const checked = ref(true);
const indeterminate = ref(true);
const picked = ref("One");
const switched = ref(true);
const text = ref("");
const longText = ref("");
const fruit = ref();
</script>
