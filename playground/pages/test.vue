<!-- eslint-disable @typescript-eslint/ban-ts-comment -->
<template>
  <VApp height="screen">
    <VDock
      v-model="showDrawer"
      position="left"
      :drawer="drawer"
    >
      <VSidebar class="w-50 bg-amber-200">
        Hello
      </VSidebar>
    </VDock>
    <VMain class="ml-50 mt-50">
      <VButton @click="() => showDrawer=!showDrawer">
        Show Drawer
      </VButton>
      <VButton @click="() => drawer=!drawer">
        Swith to Drawer
      </VButton>
      {{ display.isMobile }}
    </VMain>
  </VApp>
</template>

<script lang="ts" setup>
import { useDisplay } from '#vui/composables'

definePageMeta({
  layout: 'blank',
})

const showDrawer = ref(true)
const drawer = ref(false)

const display = useDisplay()
</script>

<style lang="scss"></style>
