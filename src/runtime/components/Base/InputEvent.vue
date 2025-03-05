<template>
  <div
    class="overflow-hidden flex items-center space-x-1 ps-0"
    v-bind="useVuiBind({ size })"
  >
    <VButton
      v-if="clearable"
      icon="$delete"
      aspect="square"
      variant="text"
      padless="true"
      class="opacity-50"
      @click.stop="$emit('clear')"
    />
    <VButton
      v-if="loading"
      aspect="square"
      variant="text"
      padless="true"
      loading
      class="opacity-50"
    />
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseSize } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputEventProps {
  clearable?: BaseBoolean
  loading?: BaseBoolean
  size?: BaseSize
}

defineProps<BaseInputEventProps>()
defineEmits(['clear'])
</script>

<style lang="scss">

</style>
