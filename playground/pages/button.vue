<template>
  <KCard :ui="{ body: 'grid gap-4' }">
    <KCard
      v-for="variant in variants"
      :key="variant"
      :title="`Button ${variant}`"
      :ui="{ body: 'flex flex-col gap-2' }"
    >
      <div class="flex gap-2 ">
        <KButton
          v-for="color in colors"
          :key="color"
          :color="color"
          :text="color"
          :variant="variant"
          effect="ripple"
          class="capitalize"
        />
      </div>
      <div class="flex gap-2">
        <KButton
          v-for="color in colors"
          :key="color"
          :color="color"
          :text="color"
          :variant="variant"
          effect="click"
          prepend-icon="i-mdi-arrow-left"
          class="capitalize"
        />
      </div>
      <div class="flex gap-2">
        <KButton
          v-for="color in colors"
          :key="color"
          :color="color"
          :text="color"
          :variant="variant"
          append-icon="i-mdi-arrow-right"
          class="capitalize"
        />
      </div>
      <div class="flex gap-2">
        <KButton
          v-for="color in colors"
          :key="color"
          :color="color"
          :variant="variant"
          icon="i-mdi-arrow-right"
          class="capitalize"
        />
      </div>
    </KCard>
  </KCard>
</template>

<script lang="ts" setup>
import type { BaseColor, BaseVariant } from 'vui/types'

const colors: Array<BaseColor> = ['default', 'primary', 'secondary', 'success', 'info', 'warning', 'error']
const variants: Array<BaseVariant> = ['text', 'solid', 'tonal', 'outlined']
</script>

<style lang="scss">

</style>
