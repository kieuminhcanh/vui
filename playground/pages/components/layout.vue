<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Layout</h1>
    <p class="text-gray-500">
      <code>VLayout</code> is a self-contained grid shell — unlike <code>VApp</code> it does not
      force full-screen, so it can be embedded anywhere. Children (<code>VNavbar</code>,
      <code>VSidebar</code>, <code>VMain</code>, <code>VFooter</code>) auto-place into their grid
      area.
    </p>

    <VCard
      title="Basic shell (embedded)"
      shadow="sm"
      rounded="lg"
      class="bg-white p-0 overflow-hidden"
    >
      <VLayout :height="360" class="border border-gray-200 rounded-lg overflow-hidden">
        <VNavbar class="bg-white border-b border-gray-200">
          <template #start><b>Navbar</b></template>
          <template #end
            ><VButton text="Action" size="xs" variant="tonal" color="primary"
          /></template>
        </VNavbar>

        <VSidebar class="bg-gray-50 border-e border-gray-200 !w-48">
          <VList>
            <VListItem text="Dashboard" icon="$search" />
            <VListItem text="Reports" icon="$file" />
            <VListItem text="Settings" icon="$edit" />
          </VList>
        </VSidebar>

        <VMain class="p-4 overflow-y-auto bg-white">
          <p>Main content area. Sidebar + navbar + footer are placed by the grid.</p>
        </VMain>

        <VFooter class="bg-white border-t border-gray-200 px-4 py-2 text-sm text-gray-500">
          Footer
        </VFooter>
      </VLayout>
    </VCard>

    <VCard title="Toggleable sidebar" shadow="sm" rounded="lg" class="bg-white p-0 overflow-hidden">
      <VLayout :height="320" class="border border-gray-200 rounded-lg overflow-hidden">
        <VNavbar class="bg-white border-b border-gray-200">
          <template #start>
            <VButton icon="$menu" size="sm" variant="text" @click="open = !open" />
            <b>App</b>
          </template>
        </VNavbar>
        <VSidebar v-model="open" class="bg-gray-50 border-e border-gray-200 !w-48">
          <VList>
            <VListItem text="Item A" />
            <VListItem text="Item B" />
          </VList>
        </VSidebar>
        <VMain class="p-4 bg-white">Toggle the sidebar with the menu button.</VMain>
      </VLayout>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const open = ref(true);
</script>
