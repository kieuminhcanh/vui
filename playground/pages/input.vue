<template>
  <VContainer>
    <VSheet class="w-1/2 space-y-4">
      <template
        v-for="size in sizes"
        :key="size"
      >
        <template
          v-for="variant in variants"
          :key="variant"
        >
          <VInput
            placeholder="Name"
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
      </template>
    </VSheet>
  </VContainer>
</template>

<script lang="ts" setup>
const { variants, sizes } = useVuiTest()
</script>

<style lang="scss"></style>
