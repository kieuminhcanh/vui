<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Alert</h1>

    <VCard title="Basic Alerts" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4">
        <VAlert
          title="Information"
          text="This is an informational alert to highlight key events."
          color="primary"
        />
        <VAlert
          title="Success"
          text="Process completed successfully!"
          color="success"
          icon="$success"
        />
        <VAlert
          title="Warning"
          text="Be careful, this action is irreversible."
          color="warning"
          icon="$warning"
        />
        <VAlert
          title="Error"
          text="Something went wrong. Please check your input."
          color="error"
          icon="$error"
        />
      </div>
    </VCard>

    <VCard title="Closeable Alerts" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4">
        <VAlert
          v-model="showAlert1"
          title="Dismissible Alert"
          text="You can close this alert by clicking the icon on the right."
          color="info"
          closeable
        />
        <VButton
          v-if="!showAlert1"
          text="Show Alert Again"
          size="sm"
          variant="tonal"
          @click="showAlert1 = true"
        />
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const showAlert1 = ref(true);
</script>
