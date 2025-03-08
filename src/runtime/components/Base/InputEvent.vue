<template>
  <div
    class="overflow-hidden flex items-center space-x-1 "
    v-bind="useVuiBind({ size })"
  >
    <slot name="start" />
    <VButton
      v-if="loading"
      aspect="square"
      variant="text"
      padless
      loading
      size="none"
      inert
      class="opacity-50"
    />
    <VButton
      v-if="clearable"
      icon="$delete"
      aspect="square"
      variant="text"
      padless
      size="none"
      class="opacity-50"
      @click.stop="$emit('clear')"
    />
    <slot />
    <slot name="end" />
  </div>
</template>

<script lang="ts" setup>
import type { BaseBoolean, BaseSize } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputEventProps {
  clearable?: boolean
  opened?: BaseBoolean
  loading?: boolean
  size?: BaseSize
}

defineProps<BaseInputEventProps>()
defineEmits(['clear'])
</script>

<style lang="scss">

</style>
