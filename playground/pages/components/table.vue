<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Table</h1>

    <VCard title="Basic Table" shadow="sm" rounded="lg" class="bg-white overflow-hidden">
      <div class="overflow-x-auto">
        <VTable size="lg" class="min-w-full">
          <template #header>
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Email
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Role
                </th>
              </tr>
            </thead>
          </template>
          <template #body>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="user in users" :key="user.email">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                  {{ user.name }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.email }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <VBadge
                    :text="user.role"
                    :color="user.role === 'Admin' ? 'primary' : 'success'"
                  />
                </td>
              </tr>
            </tbody>
          </template>
        </VTable>
      </div>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
const users = [
  { name: "John Doe", email: "john@example.com", role: "Admin" },
  { name: "Jane Smith", email: "jane@example.com", role: "User" },
  { name: "Bob Johnson", email: "bob@example.com", role: "User" },
];
</script>
