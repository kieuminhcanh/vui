<template>
  <div
    class="overflow-hidden flex items-center space-x-1 "
    v-bind="useVuiBind({ size })"
  >
  <slot name="start"></slot>
    <VButton
      v-if="loading"
      aspect="square"
      variant="text"
      padless      
      loading
      inert
      class="opacity-50"
    />
    <VButton
      v-if="clearable"
      icon="$delete"
      aspect="square"
      variant="text"
      padless
      class="opacity-50"
      @click.stop="$emit('clear')"
    />
    <slot />
    <slot name="end"></slot>
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseSize } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputEventProps {
  clearable?: BaseBoolean
  opened?: BaseBoolean
  loading?: BaseBoolean
  size?: BaseSize
}

defineProps<BaseInputEventProps>()
defineEmits(['clear'])
</script>

<style lang="scss">

</style>
