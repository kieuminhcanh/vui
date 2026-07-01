<template>
  <VNavbar shadow="md" rounded="none" size="lg">
    <template #start>
      <VButton variant="outlined" color="amber-600" size="xs" rounded="full">
        Tailwind UI is now Tailwind Plus
      </VButton>
    </template>
    <VButton
      variant="outlined"
      icon="$search"
      color="gray-500"
      size="xs"
      rounded="full"
      text="Ctrl K"
    />
    <VButton text="UI Blocks" />
    <VButton text="Templates" />
    <VButton text="UI Kit" />
    <VDivider vertical />
    <VButton text="Sign in" />
    <VButton variant="solid" color="primary" text="Get full access" size="xs" rounded="full" />
  </VNavbar>
  <VMain>
    <VContainer>
      <VRow layout="flex" align="stretch" class="my-25">
        <VCol>
          <VCard>
            <p
              class="font-mono text-[0.8125rem]/6 font-medium tracking-widest text-pretty uppercase text-gray-600"
            >
              By the makers of Tailwind CSS
            </p>
            <h1 class="mt-2 text-6xl tracking-tighter sm:text-8xl text-pretty">
              Build your next idea even faster.
            </h1>
          </VCard>
        </VCol>
        <VCol>
          <VCard
            height="full"
            :body-props="{ class: 'flex items-center' }"
            :footer-props="{ class: 'space-x-4' }"
          >
            Beautifully designed, expertly crafted components and templates, built by the makers of
            Tailwind CSS. The perfect starting point for your next project.
            <template #footer>
              <VButton text="Explore templates" variant="solid" rounded="full" end-icon="$next" />
              <VButton
                text="Explore templates"
                variant="outlined"
                rounded="full"
                end-icon="$next"
              />
            </template>
          </VCard>
        </VCol>
      </VRow>
      <VRow>
        <VTabs v-model="tab">
          <VTabsItem text="Marketing" value="marketing" />
          <VTabsItem text="Application UI" value="application" />
          <VTabsItem text="Ecommerce" value="ecommerce" />
        </VTabs>
        <VTabs v-model="tab">
          <VTabsWindow value="marketing">Content 1</VTabsWindow>
          <VTabsWindow value="application">Content 2</VTabsWindow>
          <VTabsWindow value="ecommerce">Content 3</VTabsWindow>
        </VTabs>
      </VRow>
    </VContainer>
  </VMain>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const tab = ref("marketing");
</script>
