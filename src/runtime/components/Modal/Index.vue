<template>
  <VDrawer v-model="modelValue" v-bind="useDataFilter(props)">
    <template #activator="activatorProps">
      <slot name="activator" v-bind="activatorProps" />
    </template>
    <slot />
  </VDrawer>
</template>

<script lang="ts" setup>
import { useDataFilter, useVuiDefaults } from '#vui/composables'
import type { DrawerProps } from '#vui/types'

export interface ModalProps extends DrawerProps {

}

const props = withDefaults(defineProps<ModalProps>(), useVuiDefaults('Modal'))

defineEmits(['update:modelValue'])

const modelValue = defineModel({ type: Boolean })
</script>
