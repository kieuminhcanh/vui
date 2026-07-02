<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Modal</h1>

    <VCard title="Basic Modals" shadow="sm" rounded="lg" class="bg-white">
      <div class="flex flex-wrap gap-4">
        <VButton
          text="Open Center Modal"
          variant="solid"
          color="primary"
          @click="showCenter = true"
        />
        <VButton
          text="Open Right Drawer"
          variant="outlined"
          color="primary"
          @click="showRight = true"
        />
      </div>

      <!-- Center Modal -->
      <VModal v-model="showCenter" position="center">
        <div class="bg-white p-6 rounded-lg max-w-md mx-auto shadow-xl space-y-4">
          <h3 class="text-lg font-bold">Confirm action</h3>
          <p class="text-gray-500 text-sm">
            Are you sure you want to perform this action? This operation will affect global configs.
          </p>
          <div class="flex justify-end gap-3">
            <VButton
              text="Cancel"
              variant="outlined"
              color="gray-500"
              size="sm"
              @click="showCenter = false"
            />
            <VButton
              text="Confirm"
              variant="solid"
              color="primary"
              size="sm"
              @click="showCenter = false"
            />
          </div>
        </div>
      </VModal>

      <!-- Right Drawer Modal -->
      <VModal v-model="showRight" position="right">
        <div class="bg-white h-full w-80 p-6 shadow-xl flex flex-col justify-between">
          <div class="space-y-4">
            <h3 class="text-lg font-bold">Drawer Panel</h3>
            <p class="text-gray-500 text-sm">
              Use drawers to display details, options, configuration parameters, or action menus.
            </p>
          </div>
          <VButton
            text="Close"
            variant="tonal"
            color="error"
            size="sm"
            class="w-full"
            @click="showRight = false"
          />
        </div>
      </VModal>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const showCenter = ref(false);
const showRight = ref(false);
</script>
