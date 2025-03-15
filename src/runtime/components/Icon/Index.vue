<template>
  <VBaseIcon class="v-icon-size" v-bind="props" />
</template>

<script
  lang="ts"
  setup
>
import { useVuiDefaults } from '#imports'
import type { BaseIconProps } from '#vui/types'

export interface IconProps extends BaseIconProps {
}

const props = withDefaults(defineProps<IconProps>(), useVuiDefaults('Icon'))
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-icon {
      @apply inline text-inherit;
    }
  }
</style>
