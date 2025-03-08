<template>
  <VBaseInputEvent v-bind="{ loading, clearable }" @clear="$emit('clear')">
    <VButton :icon="!opened ? '$expand' : '$collapse'" color="none" variant="text" padless aspect="square"
      @click.stop="$emit('expandClick')" />
  </VBaseInputEvent>
</template>

<script
  lang="ts"
  setup
>
import type { BaseBoolean, BaseSize } from '#vui/types'
import { useVuiBind } from '#vui/composables'

export interface BaseInputEventProps {
  clearable?: BaseBoolean
  opened?: BaseBoolean
  loading?: BaseBoolean
  size?: BaseSize
}

defineProps<BaseInputEventProps>()

</script>

<style lang="scss"></style>
