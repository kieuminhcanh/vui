<template>
  <VContainer class="grid grid-cols-2 gap-10">
    <VSheet
      v-for="variant in variants"
      :key="variant"
      class="bg-gray-100"
    >
      <template
        v-for="size in sizes"
        :key="size"
      >
        <VSelect
          placeholder="Name"
          :items="variants"
          :variant="variant"
          color="default"
          :size="size"
          start-outer-icon="$calendar"
          end-outer-icon="$complete"
          icon="$plus"
          end-icon="$edit"
          loading
          clearable
        />
      </template>
    </VSheet>
  </VContainer>
</template>

<script lang="ts" setup>
const { variants, sizes } = useVuiTest()
</script>

<style lang="scss">

</style>
