<template>
  <KContainer class="p-4">
    <KCard
      v-for="variant in variants"
      :key="variant"
      :title="`Button ${variant}`"
      :ui="{ body: 'flex flex-col gap-2' }"
    >
      <div class="flex gap-2">
        <KButton
          v-for="color in colors"
          :key="color"
          :color="color"
          :text="color"
          :variant="variant"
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

    <KCard title="Button Test" :ui="{ body: 'flex gap-2' }">
      <KButton
        text="default"
        class="capitalize"
      />
      <KButton
        text="Primary"
        color="primary"
        class="capitalize"
      />
    </KCard>
    <KAccordionList>
      <KAccordionItem title="This is header" subtitle="This is subtitle">
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
      </KAccordionItem>
      <KAccordionItem
        title="This is header"
        subtitle="This is subtitle"
        content="This is content"
        opened
      >
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam magni quaerat incidunt ad hic, quod harum ut nobis porro repellat quibusdam sit laborum corporis impedit eius voluptatem? Aut, similique dolorum.</p>
      </KAccordionItem>
      <KAccordionItem title="This is header" subtitle="This is subtitle" content="This is content" />
    </KAccordionList>
    <pre>
      {{ items.join(', ') }}
    </pre>
  </KContainer>
</template>

<script setup lang="ts">
import type { ButtonVariant } from '../src/runtime/types'

const items = ref<boolean[]>([])

const colors = ['default', 'primary', 'secondary', 'success', 'info', 'warning', 'error']
const variants: Array<ButtonVariant> = ['text', 'solid', 'tonal', 'outlined']
</script>
