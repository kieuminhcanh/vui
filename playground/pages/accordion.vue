<template>
  <KAccordionList v-model="items">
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
</template>

<script lang="ts" setup>
const items = ref<boolean[]>([])
</script>

<style lang="scss">

</style>
