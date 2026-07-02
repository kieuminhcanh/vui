<template>
  <VContainer class="space-y-6 py-8">
    <h1 class="text-3xl font-bold">Card</h1>

    <VCard
      title="Default Card"
      subtitle="Simple container component"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      This is a basic card. Cards are built to hold various contents like text, images, and other
      nested components.
      <template #footer>
        <VButton text="Action" variant="tonal" size="sm" />
      </template>
    </VCard>

    <VCard
      title="Variants"
      subtitle="Different visual weights"
      shadow="sm"
      rounded="lg"
      class="bg-white space-y-4"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <VCard title="Solid primary" variant="solid" color="primary" class="p-4">
          Solid variant with a primary background.
        </VCard>
        <VCard title="Outlined warning" variant="outlined" color="warning" class="p-4">
          Outlined variant with a warning border.
        </VCard>
        <VCard title="Tonal success" variant="tonal" color="success" class="p-4">
          Tonal variant with a success background.
        </VCard>
        <VCard title="Plain text/flat" variant="text" color="gray-500" class="p-4">
          Text/flat variant without active background/border styles.
        </VCard>
      </div>
    </VCard>

    <VCard
      title="Horizontal Layout"
      subtitle="Media on the side"
      shadow="sm"
      rounded="lg"
      class="bg-white"
    >
      <VCard
        direction="horizontal"
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
        class="overflow-hidden bg-gray-50"
      >
        <div class="p-4">
          <h3 class="font-bold text-lg">Product Title</h3>
          <p class="text-gray-500 mt-2">
            This card is rendered horizontally. Great for products, news feeds, or profile badges.
          </p>
        </div>
      </VCard>
    </VCard>
  </VContainer>
</template>

<script lang="ts" setup>
// Card component demo
</script>
