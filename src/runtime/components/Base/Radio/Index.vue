<template>
  <VBaseItem
    class="v-radio v-input-size"
    :icon="modelValue === value ? '$radioOn' : '$radioOff'"
    v-bind="useDataFilter(props)"
    @click="modelValue = value"
  >
    <slot />
  </VBaseItem>
</template>

<script lang="ts" setup>
import { useDataFilter } from '#vui/composables'

export interface RadioItem {
  text: string
  value: string | number
}

export interface RadioProps {
  value?: string | number
  name?: string
  disabled?: boolean
  text?: string
}

defineOptions({
  name: 'Radio',
})

const props = defineProps<RadioProps>()
const modelValue = defineModel<string | number>()
</script>

<style lang="scss">

</style>
