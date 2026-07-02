<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Tabs</h1>

    <VCard title="Basic Tabs" shadow="sm" rounded="lg" class="bg-white">
      <div class="space-y-4">
        <VTabs v-model="activeTab" class="flex gap-2 border-b border-gray-200 pb-2">
          <VTabsItem text="Home Profile" value="home" />
          <VTabsItem text="Security & Key" value="security" />
          <VTabsItem text="Settings Area" value="settings" />
        </VTabs>

        <VTabs v-model="activeTab" class="mt-4">
          <VTabsWindow value="home" class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Home Profile</h3>
            <p class="text-gray-600">
              This is the profile panel context. Manage personal information here.
            </p>
          </VTabsWindow>
          <VTabsWindow value="security" class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Security & Key</h3>
            <p class="text-gray-600">
              Change credentials, secure API tokens and enable two-factor authentication.
            </p>
          </VTabsWindow>
          <VTabsWindow value="settings" class="p-4 bg-gray-50 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Settings Area</h3>
            <p class="text-gray-600">
              Configure global preferences, default layout parameters and storage paths.
            </p>
          </VTabsWindow>
        </VTabs>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const activeTab = ref("home");
</script>
