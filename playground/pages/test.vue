<template>
  <div class="container ">
    <div class=" h-500 bg-amber-100 space-x-5 p-5">
      <VMenu :items="['Item 1', 'Item 2', 'Item 3']">
        <template #activator="{ id }">
          <VButton :id="id" text="Click Me" variant="outlined" color="primary" />
        </template>
      </VMenu>

      <VButton variant="outlined" color="primary">
        Xin chào các bạn
        <VMenu activator="parent" :items="['Item 1', 'Item 2', 'Item 3']" />
      </VButton>

      <VMenu activator="body" :items="['Item 1', 'Item 2', 'Item 3']" />
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
