<template>
  <KApp layout="basic">
    <!-- <template #header>
      <KNavbar>
        <template #start>
          <KAvatar src="https://flowbite.com/docs/images/logo.svg" size="md" />
        </template>
<template #default>
          <input type="text" class="input input-ghost" placeholder="Search...">
          <KButton variant="text" color="primary">
            Home
          </KButton>
          <KButton color="primary">
            API
          </KButton>
          <KButton variant="text" color="primary">
            About us
          </KButton>
        </template>
<template #end>
          <KButton variant="text" color="secondary">
            Home
          </KButton>
          <KButton variant="text" color="secondary">
            API
          </KButton>
          <KButton variant="text" color="secondary">
            About us
          </KButton>
        </template>
</KNavbar>
</template> -->
    <template #sidebar>
      <KSidebar
        v-model="sidebarLeftActive"
        location="left"
        variant="outlined"
        color="primary"
      >
        <KNavbar color="primary" shadow="none">
          Sidebar
        </KNavbar>
        <KList divider="y">
          <KListItem title="Dashboard" subtitle="General Information" icon="i-material-symbols-light:dashboard" />
          <KListItem title="Design" subtitle="Design house" icon="i-material-symbols-light:design-services" />
          <KListItem title="Location" icon="i-material-symbols-light:add-location-rounded">
            <template #items>
              <KListItem title="Dashboard">
                <template #items>
                  <KListItem title="Dashboard" />
                  <KListItem title="Design" />
                  <KListItem title="Location" />
                  <KListItem title="Documents" />
                </template>
              </KListItem>
              <KListItem title="Design" />
              <KListItem title="Location" />
              <KListItem title="Documents" />
            </template>
          </KListItem>
          <KListItem title="Documents" icon="i-material-symbols-light:add-location-rounded" />
        </KList>
        <!-- <KList>
          <KListItem title="Dashboard 1" icon="i-material-symbols-light:crop-square" />
          <KListItem
            title="Dashboard 2"
            icon="i-material-symbols-light:crop-square"
          >
            <template #items>
              <KListItem title="Dashboard 2.1" />
              <KListItem title="Dashboard 2.2" />
              <KListItem title="Dashboard 2.3" />
            </template>
          </KListItem>
        </KList> -->
      </KSidebar>
    </template>
    <NuxtPage />
    <!-- <template #footer>
      <KSheet class="bg-green-300 px-2 py-1">
        Footer
      </KSheet>
    </template> -->
  </KApp>
</template>

<script setup lang="ts">
// const layout = ref<'basic' | 'advanced' | 'custom'>('basic')
const sidebarLeftActive = ref(true)
// const sidebarRightActive = ref(true)
</script>
