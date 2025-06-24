<template>
  <div class="h-screen w-screen">
    <VContainer width="full" variant="text" color="stone-900" class="flex space-x-4">
      <VTabs>
        <template #header>
          <VTabsItem text="Marketing" />
          <VTabsItem text="Application UI" />
          <VTabsItem text="Ecommerce"  />
        </template>
        <VTabsWindow >Content 1</VTabsWindow>
        <VTabsWindow >Content 2</VTabsWindow>
        <VTabsWindow >Content 3</VTabsWindow>
      </VTabs>
      <VTabs v-model="tab">
        <template #header>
          <VTabsItem text="Marketing" value="marketing" />
          <VTabsItem text="Application UI" value="application"/>
          <VTabsItem text="Ecommerce"  value="ecommerce"/>
        </template>        
      </VTabs>
      <VTabs v-model="tab">
        <VTabsWindow value="marketing">Content 1</VTabsWindow>
        <VTabsWindow value="application">Content 2</VTabsWindow>
        <VTabsWindow value="ecommerce">Content 3</VTabsWindow>
      </VTabs>
    </VContainer>
    <VContainer width="full" variant="text" color="stone-900" class="flex space-x-4">
      <VButton text="Xin chào" color="primary" variant="solid" to="http://google.com" :avatar-props="{
        icon: '$checkboxOn',
      }" />
      <VButton icon="$calendar" size="xs" to="http://google.com" />
      <VButton icon="$calendar" size="sm" to="http://google.com" />
      <VButton icon="$calendar" size="md" to="http://google.com" />
      <VButton icon="$calendar" size="lg" to="http://google.com" />
      <VButton icon="$calendar" size="xl" to="http://google.com" />
      <VButton icon="$calendar" size="xl" to="http://google.com" />
      <VButton icon="$calendar" color="warning" size="2xl" to="http://google.com" />
      <VIcon icon="$calendar" size="2xl" to="http://google.com" />
    </VContainer>
    <VContainer width="full" height="50" variant="tonal" color="error">
      <VButton text="Xin chào" />
    </VContainer>
    <VContainer width="full" height="50" variant="outlined" color="error">
      <VButton text="Xin chào" />
    </VContainer>
    <VContainer width="full" height="50" variant="solid" color="error">
      <VButton text="Xin chào" />
    </VContainer>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})

const tab = ref('marketing')
</script>
