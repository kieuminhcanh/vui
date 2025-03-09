<template>
  <VBaseButton v-bind="props" />
</template>

<script
  lang="ts"
  setup
>
import type { BaseButtonProps } from '#vui/types'
import { useVuiDefaults } from '#vui/composables'

export interface ButtonProps extends BaseButtonProps {
}

const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
</script>
