<template>
  <VBaseIcon v-bind="props" />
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

      &[data-ui~='size:xs'] {
        @apply h-6 w-6;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 w-8;
      }

      &[data-ui~='size:md'] {
        @apply h-10 w-10;
      }

      &[data-ui~='size:lg'] {
        @apply h-14 w-14;
      }

      &[data-ui~='size:xl'] {
        @apply h-18 w-18;
      }

      &[data-ui~='size:2xl'] {
        @apply h-24 w-24;
      }
    }
  }
</style>
