<template>
  <div class="h-screen w-screen flex justify-center items-center">
    <div class="h-100 w-100 space-y-10">
      <VModal animate="animate-bounce-fade-in">
        <template #activator="{ open }">
          <VButton @click="open">
            Open Modal
          </VButton>
        </template>
        <VCard title="This is title" subtitle="This is subtitle">
          <p>This is content</p>
        </VCard>
      </VModal>
      <VButton>
        Open Dialog
        <VDrawer activator="parent" animate="animate-bounce-fade-in">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton>
      <!-- <VButton>
        Open Left
        <VDrawer activator="parent" position="left" animate="animate-slide-in-left">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton>
      <VButton>
        Open Right
        <VDrawer activator="parent" position="right" animate="animate-slide-in-right">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton>
      <VButton>
        Open Top
        <VDrawer activator="parent" position="top" animate="animate-slide-in-top">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton>
      <VButton>
        Open Bottom
        <VDrawer activator="parent" position="bottom" animate="animate-slide-in-bottom">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton>
      <VButton>
        Open Center
        <VDrawer activator="parent" position="center" animate="animate-bounce-fade-in">
          <VCard title="This is title" subtitle="This is subtitle">
            <p>This is content</p>
          </VCard>
        </VDrawer>
      </VButton> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'blank',
})
</script>
