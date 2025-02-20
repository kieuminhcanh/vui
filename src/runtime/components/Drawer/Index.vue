<template>
  <VOverlay
    :enter-animate="position === 'left' ? 'animate-slide-in-left' : 'animate-slide-in-right'"
    :leave-animate="position === 'left' ? 'animate-slide-out-left' : 'animate-slide-out-right'"
  >
    <VSidebar
      variant="solid"
      class="bg-white"
      drawer
      v-bind="props"
    >
      This is sidebar 1
    </VSidebar>
  </VOverlay>
</template>

<script lang="ts" setup>
export interface DrawerProps {
  position?: 'left' | 'right'
}

const props = withDefaults(defineProps<DrawerProps>(), {
  position: 'left',
})
</script>

<style lang="scss">

</style>
