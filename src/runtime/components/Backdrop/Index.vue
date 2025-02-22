<template>
  <div class="v-overlay">
    <!-- @vue-expect-error -->
    <template v-for="(_, slot) in $slots">
      <slot :name="slot" />
    </template>
  </div>
</template>

<script lang="ts" setup>
defineEmits(['afterEnter'])
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-overlay {
      @apply bg-gray-900 opacity-70 fixed inset-0 z-30;
    }
  }
</style>
