<template>
  <VBaseButton
    class="v-button"
    v-bind="useDataFilter($props, {
      propsIf: [[!iconOnly, { size }, { avatarProps: { ...props.avatarProps, size }, size: undefined }]],
    })"
  >
    <template v-for="(_, slot) in $slots" :key="slot">
      <slot :name="slot" />
    </template>
  </VBaseButton>
</template>

<script
  lang="ts"
  setup
>
import { useSlots, computed } from 'vue'
import type { BaseButtonProps } from '#vui/types'
import { useDataFilter, useVuiDefaults } from '#vui/composables'

export interface ButtonProps extends BaseButtonProps {

}

const props = withDefaults(defineProps<ButtonProps>(), useVuiDefaults('Button'))
const slots = useSlots()

const iconOnly = computed(() => !props.title && !props.subtitle && !props.text && !slots.default?.())
</script>

<style>
  @reference "../../styles/index.css";

  @layer base {
    .v-button {

      &[data-ui~='size:none'] {
        @apply text-inherit;
      }

      &[data-ui~='size:xs'] {
        @apply h-6 px-2;
      }

      &[data-ui~='size:sm'] {
        @apply h-8 px-3;
      }

      &[data-ui~='size:md'] {
        @apply h-10 px-4 gap-1.5;
      }

      &[data-ui~='size:lg'] {
        @apply h-12 px-5 gap-1.5;
      }

      &[data-ui~='size:xl'] {
        @apply h-14 px-6 gap-2;
      }

      &[data-ui~='size:2xl'] {
        @apply h-16 px-7 gap-2;
      }
    }
  }
</style>
