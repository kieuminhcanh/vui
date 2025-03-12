<template>
  <component
    :is="tag"
    class="v-base"
    :data-ui="useDataUi(props)"
    :inert="disabled || inert"
  >
    <slot />
  </component>
</template>

<script
  lang="ts"
  setup
>
import type { BaseColor, BaseVariant, BaseRounded, BaseSize, BaseShadow, BaseBoolean } from '#vui/types'
import { useDataUi } from '#vui/composables'

export interface BaseProps {
  variant?: BaseVariant
  rounded?: BaseRounded
  size?: BaseSize
  color?: BaseColor
  shadow?: BaseShadow
  inert?: BaseBoolean
  disabled?: BaseBoolean
}

const { tag = 'div', ...props } = defineProps<BaseProps & { tag?: keyof HTMLElementTagNameMap }>()
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-base {
      @apply text-inherit;

      &[data-ui~='size:xs'] {
        @apply text-xs px-1 py-0.5;
      }

      &[data-ui~='size:sm'] {
        @apply text-sm px-2 py-1;
      }

      &[data-ui~='size:md'] {
        @apply text-md px-3 py-1.5;
      }

      &[data-ui~='size:lg'] {
        @apply text-lg px-4 py-2;
      }

      &[data-ui~='size:xl'] {
        @apply text-xl px-5 py-2.5;
      }

      &[data-ui~='size:2xl'] {
        @apply text-2xl px-6 py-3;
      }
    }
  }
</style>
