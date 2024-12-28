<template>
  <KContainer class="p-4">
    <KCard title="Button">
      <KButton>Default</KButton>
      <KButton
        v-for="color in colors"
        :key="color"
        :color="color"
        :text="color"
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
const items = ref<boolean[]>([])

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
</script>
